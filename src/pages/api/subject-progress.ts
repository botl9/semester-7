import { db } from '../../lib/db';
import { subjects, cieMarks, assignments, surpriseTests, events } from '../../../db/schema';
import { eq, and } from 'drizzle-orm';
import { scoreInternal } from '../../lib/scoring';
import { getSyllabus } from '../../data/syllabus';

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
      // Labs and the project track no CIE/assignment/surprise-test scoring.
      const isLab = subject.category === 'PROJ' || (getSyllabus(subject.id)?.experiments?.length ?? 0) > 0;

      const cie1 = isLab ? undefined : cie.find((c) => c.examNo === 1);
      const cie2 = isLab ? undefined : cie.find((c) => c.examNo === 2);

      const cie1Marks = cie1?.marksObtained ?? null;
      const cie2Marks = cie2?.marksObtained ?? null;
      const cieComponent = cie1Marks != null && cie2Marks != null
        ? (cie1Marks + cie2Marks) / 2
        : cie1Marks ?? cie2Marks ?? 0;

      const assignList = await db.select().from(assignments).where(
        and(eq(assignments.userId, userId), eq(assignments.subjectId, subject.id))
      );
      const bestAssignAvg = isLab ? 0 : bestTwoAvg(assignList);

      const tests = await db.select().from(surpriseTests).where(
        and(eq(surpriseTests.userId, userId), eq(surpriseTests.subjectId, subject.id))
      );
      const bestTestAvg = isLab ? 0 : bestTwoAvg(tests);

      const { thing1, thing2, internalTotal } = scoreInternal(
        isLab ? [] : cie,
        isLab ? [] : assignList,
        isLab ? [] : tests
      );

      const subjectEvents = await db.select().from(events).where(
        eq(events.subjectId, subject.id)
      );

      const nextEvent = subjectEvents
        .filter((e) => new Date(e.date) > new Date())
        .sort((a, b) => a.date.getTime() - b.date.getTime())[0];

      return {
        subject: { id: subject.id, code: subject.code, title: subject.title, category: subject.category, credits: subject.credits, sortOrder: subject.sortOrder },
        cie1: cie1 ? { marksObtained: cie1.marksObtained, maxMarks: cie1.maxMarks } : null,
        cie2: cie2 ? { marksObtained: cie2.marksObtained, maxMarks: cie2.maxMarks } : null,
        cieComponent: Math.round(cieComponent * 10) / 10,
        bestAssignAvg: Math.round(bestAssignAvg * 10) / 10,
        bestTestAvg: Math.round(bestTestAvg * 10) / 10,
        internalTotal: Math.round(internalTotal * 10) / 10,
        thing1: { total: thing1.total, filled: thing1.filled },
        thing2: { total: thing2.total, filled: thing2.filled },
        nextEvent: nextEvent ? { title: nextEvent.title, date: nextEvent.date.toISOString() } : null,
      };
    })
  );

  return new Response(JSON.stringify(subjectProgress), {
    headers: { 'Content-Type': 'application/json' },
  });
}
