import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from '../db/schema';
import bcrypt from 'bcryptjs';

const dbUrl = process.env.TURSO_DATABASE_URL || 'file:./preview.db';

const topics = [
  'Studying Distributed Systems',
  'Deep Learning revision',
  'Full Stack Web Dev',
  'Cryptography problem set',
  'Data Mining assignment',
  'Project Phase-I planning',
  'ML algorithms review',
  'Network security protocols',
  'Backend API design',
  'Database normalization',
  'Kubernetes deployment',
  'Transformer architecture',
  'OAuth 2.0 flow',
  'CI/CD pipeline setup',
  'System design prep',
  'Break',
  'Break',
  'Break',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function seed() {
  const client = createClient({ url: dbUrl });
  const db = drizzle(client, { schema });

  const pinHash = await bcrypt.hash('1234', 10);
  await db.insert(schema.users).values({
    id: 'admin-1',
    username: 'admin',
    pinHash,
    isAdmin: true,
    createdAt: new Date(),
  }).onConflictDoNothing();
  console.log('User ready');

  const sessionRows = [];
  const startDate = new Date('2026-01-15T09:00:00+05:30');
  const now = new Date();

  let count = 0;
  let dayCursor = new Date(startDate);

  while (dayCursor < now) {
    const sessionsToday = randInt(1, 4);
    for (let s = 0; s < sessionsToday; s++) {
      const hour = 9 + randInt(0, 8);
      const minute = randInt(0, 59);
      const ts = new Date(dayCursor);
      ts.setHours(hour, minute, 0, 0);

      if (ts > now) break;

      const isBreak = count % 5 === 4;
      const topic = isBreak ? 'Break' : pick(topics);

      sessionRows.push({
        id: crypto.randomUUID(),
        userId: 'admin-1',
        topic,
        durationMinutes: isBreak ? 5 : 25,
        actualSeconds: isBreak ? randInt(240, 300) : randInt(1200, 1500),
        source: isBreak ? 'break' : 'focus',
        completedAt: ts,
      });
      count++;
    }

    dayCursor.setDate(dayCursor.getDate() + randInt(1, 3));
    dayCursor.setHours(9, 0, 0, 0);
  }

  for (const row of sessionRows) {
    await db.insert(schema.pomodoroSessions).values(row);
  }

  console.log(`Seeded ${sessionRows.length} pomodoro sessions`);

  client.close();
  console.log('Done');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
