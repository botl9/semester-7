import { db } from '../../lib/db';
import { subjects, cieMarks, assignments, surpriseTests, cieSchedule } from '../../../db/schema';
import { eq, and } from 'drizzle-orm';

export const prerender = false;

function bestTwoAvg(items: { marks: number | null }[]): number {
  const valid = items
    .map(a => a.marks)
    .filter((m): m is number => m != null)
    .sort((a, b) => b - a)
    .slice(0, 2);
  if (valid.length === 0) return 0;
  return valid.reduce((s, m) => s + m, 0) / valid.length;
}

export async function GET({ locals }: { locals: App.Locals }) {
  const userId = locals.userId;
  if (!userId) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const allSubjects = await db.select().from(subjects).orderBy(subjects.sortOrder);

  const subjectProgress = await Promise.all(
    allSubjects.map(async (subject) => {
      const cie = await db.select().from(cieMarks).where(
        and(eq(cieMarks.userId, userId), eq(cieMarks.subjectId, subject.id))
      );
      const cie1 = cie.find((c) => c.examNo === 1);
      const cie2 = cie.find((c) => c.examNo === 2);

      const cie1Marks = cie1?.marksObtained ?? null;
      const cie2Marks = cie2?.marksObtained ?? null;
      const cieComponent = cie1Marks != null && cie2Marks != null
        ? (cie1Marks + cie2Marks) / 2
        : cie1Marks ?? cie2Marks ?? 0;

      const assignList = await db.select().from(assignments).where(
        and(eq(assignments.userId, userId), eq(assignments.subjectId, subject.id))
      );
      const bestAssignAvg = bestTwoAvg(assignList);

      const tests = await db.select().from(surpriseTests).where(
        and(eq(surpriseTests.userId, userId), eq(surpriseTests.subjectId, subject.id))
      );
      const bestTestAvg = bestTwoAvg(tests);

      const internalTotal = cieComponent + bestAssignAvg + bestTestAvg;

      const schedule = await db.select().from(cieSchedule).where(
        eq(cieSchedule.subjectId, subject.id)
      );

      const nextEvent = schedule
        .filter((s) => new Date(s.date) > new Date())
        .sort((a, b) => a.date.getTime() - b.date.getTime())[0];

      return {
        subject: { id: subject.id, code: subject.code, title: subject.title, category: subject.category, credits: subject.credits, sortOrder: subject.sortOrder },
        cie1: cie1 ? { marksObtained: cie1.marksObtained, maxMarks: cie1.maxMarks } : null,
        cie2: cie2 ? { marksObtained: cie2.marksObtained, maxMarks: cie2.maxMarks } : null,
        cieComponent: Math.round(cieComponent * 10) / 10,
        bestAssignAvg: Math.round(bestAssignAvg * 10) / 10,
        bestTestAvg: Math.round(bestTestAvg * 10) / 10,
        internalTotal: Math.round(internalTotal * 10) / 10,
        nextEvent: nextEvent ? { examNo: nextEvent.examNo, date: nextEvent.date.toISOString() } : null,
      };
    })
  );

  return new Response(JSON.stringify(subjectProgress), {
    headers: { 'Content-Type': 'application/json' },
  });
}
