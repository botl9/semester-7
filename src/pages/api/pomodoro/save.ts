import { db } from '../../../lib/db';
import { pomodoroSessions } from '../../../../db/schema';

export const prerender = false;

export async function POST({ locals, request }: { locals: App.Locals; request: Request }) {
  const userId = locals.userId;
  if (!userId) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const body = await request.json();
  const { topic, durationMinutes, actualSeconds, source } = body;

  if (!durationMinutes || actualSeconds == null || !source) {
    return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  }

  if (!['focus', 'break'].includes(source)) {
    return new Response(JSON.stringify({ error: 'Invalid source' }), { status: 400 });
  }

  await db.insert(pomodoroSessions).values({
    id: crypto.randomUUID(),
    userId,
    topic: topic || null,
    durationMinutes,
    actualSeconds,
    source,
    completedAt: new Date(),
  });

  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
