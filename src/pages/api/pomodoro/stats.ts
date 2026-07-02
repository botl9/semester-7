import { db } from '../../../lib/db';
import { pomodoroSessions } from '../../../../db/schema';
import { eq, sql } from 'drizzle-orm';

export const prerender = false;

export async function GET({ locals }: { locals: App.Locals }) {
  const userId = locals.userId;
  if (!userId) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTs = today.getTime();

  const agg = await db.select({
    totalSeconds: sql<number>`coalesce(sum(${pomodoroSessions.actualSeconds}), 0)`,
    focusSeconds: sql<number>`coalesce(sum(case when ${pomodoroSessions.source} = 'focus' then ${pomodoroSessions.actualSeconds} else 0 end), 0)`,
    breakSeconds: sql<number>`coalesce(sum(case when ${pomodoroSessions.source} = 'break' then ${pomodoroSessions.actualSeconds} else 0 end), 0)`,
    todaySeconds: sql<number>`coalesce(sum(case when ${pomodoroSessions.completedAt} >= ${todayTs} then ${pomodoroSessions.actualSeconds} else 0 end), 0)`,
    sessionCount: sql<number>`count(*)`,
  }).from(pomodoroSessions).where(eq(pomodoroSessions.userId, userId));

  return new Response(JSON.stringify(agg[0]), {
    headers: { 'Content-Type': 'application/json' },
  });
}
