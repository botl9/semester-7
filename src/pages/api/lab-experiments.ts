import { db } from '../../lib/db';
import { labExperiments } from '../../../db/schema';
import { eq, and } from 'drizzle-orm';

export const prerender = false;

export async function GET({ locals, url }: { locals: App.Locals; url: URL }) {
  const userId = locals.userId;
  if (!userId) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const subjectId = url.searchParams.get('subjectId');
  if (!subjectId) {
    return new Response(JSON.stringify({ error: 'Missing subjectId' }), { status: 400 });
  }

  const rows = await db.select().from(labExperiments).where(
    and(eq(labExperiments.userId, userId), eq(labExperiments.subjectId, subjectId))
  );

  return new Response(JSON.stringify(rows), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST({ locals, request }: { locals: App.Locals; request: Request }) {
  const userId = locals.userId;
  if (!userId) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const body = await request.json();
  const { subjectId, experimentNo, field, value } = body;

  if (!subjectId || experimentNo == null || !field || value == null) {
    return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  }

  if (!['learned', 'recordWritten', 'observationWritten'].includes(field)) {
    return new Response(JSON.stringify({ error: 'Invalid field' }), { status: 400 });
  }

  if (typeof value !== 'boolean') {
    return new Response(JSON.stringify({ error: 'value must be boolean' }), { status: 400 });
  }

  const existing = await db.select().from(labExperiments).where(
    and(
      eq(labExperiments.userId, userId),
      eq(labExperiments.subjectId, subjectId),
      eq(labExperiments.experimentNo, experimentNo)
    )
  ).limit(1);

  if (existing.length > 0) {
    await db.update(labExperiments)
      .set({ [field]: value })
      .where(eq(labExperiments.id, existing[0].id));
  } else {
    await db.insert(labExperiments).values({
      id: crypto.randomUUID(),
      userId,
      subjectId,
      experimentNo,
      learned: field === 'learned' ? value : false,
      recordWritten: field === 'recordWritten' ? value : false,
      observationWritten: field === 'observationWritten' ? value : false,
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
