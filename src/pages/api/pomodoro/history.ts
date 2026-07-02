import { db } from '../../../lib/db';
import { pomodoroSessions } from '../../../../db/schema';
import { eq, desc } from 'drizzle-orm';

export const prerender = false;

export async function GET({ locals }: { locals: App.Locals }) {
  const userId = locals.userId;
  if (!userId) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const rows = await db.select()
    .from(pomodoroSessions)
    .where(eq(pomodoroSessions.userId, userId))
    .orderBy(desc(pomodoroSessions.completedAt))
    .limit(200);

  return new Response(JSON.stringify(rows), {
    headers: { 'Content-Type': 'application/json' },
  });
}
