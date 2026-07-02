import crypto from 'node:crypto';
import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema';

const url = process.env.TURSO_DATABASE_URL;
if (!url) throw new Error('TURSO_DATABASE_URL environment variable is not set');

const client = createClient({
  url,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const db = drizzle(client, { schema });

const subjectsData = [
  { code: 'U23CS701', title: 'Distributed Systems', credits: 3, category: 'PCC', sortOrder: 1 },
  { code: 'U23CS702', title: 'Deep Learning Technique', credits: 3, category: 'PCC', sortOrder: 2 },
  { code: 'U23CS703', title: 'Full Stack Web Development', credits: 2, category: 'PCC', sortOrder: 3 },
  { code: 'U23CS704', title: 'Cryptography and Network Security', credits: 3, category: 'PCC', sortOrder: 4 },
  { code: '---', title: 'Professional Elective – III', credits: 3, category: 'PEC', sortOrder: 5 },
  { code: 'U23CS706', title: 'Data Mining', credits: 3, category: 'OEC', sortOrder: 6 },
  { code: 'U23CS7L1', title: 'Deep Learning Technique Lab', credits: 1.5, category: 'PCC', sortOrder: 7 },
  { code: 'U23CS7L2', title: 'Full Stack Web Development Lab', credits: 1.5, category: 'PCC', sortOrder: 8 },
  { code: 'U23CS7P1', title: 'Project Work Phase-I', credits: 2, category: 'PROJ', sortOrder: 9 },
];

async function seed() {
  for (const s of subjectsData) {
    await db.insert(schema.subjects).values({ id: s.code, ...s }).onConflictDoNothing();
    console.log(`  ${s.code} ${s.title}`);
  }
  console.log('Seeded 9 subjects');

  const firstUser = await db.select().from(schema.users).limit(1);
  const adminId = firstUser[0]?.id;
  if (!adminId) {
    console.log('No users found — skipping event seeding');
    return;
  }

  const now = new Date();
  const events = [
    { subjectId: 'U23CS701', title: 'CIE 1', date: new Date('2026-08-18') },
    { subjectId: 'U23CS702', title: 'CIE 1', date: new Date('2026-08-19') },
    { subjectId: 'U23CS703', title: 'CIE 1', date: new Date('2026-08-20') },
    { subjectId: 'U23CS704', title: 'CIE 1', date: new Date('2026-08-21') },
    { subjectId: 'U23CS706', title: 'CIE 1', date: new Date('2026-08-22') },
    { subjectId: 'U23CS701', title: 'CIE 2', date: new Date('2026-10-20') },
    { subjectId: 'U23CS702', title: 'CIE 2', date: new Date('2026-10-21') },
    { subjectId: 'U23CS703', title: 'CIE 2', date: new Date('2026-10-22') },
    { subjectId: 'U23CS704', title: 'CIE 2', date: new Date('2026-10-23') },
    { subjectId: 'U23CS706', title: 'CIE 2', date: new Date('2026-10-24') },
  ];

  for (const e of events) {
    await db.insert(schema.events).values({
      id: crypto.randomUUID(),
      subjectId: e.subjectId,
      title: e.title,
      date: e.date,
      createdAt: now,
      createdBy: adminId,
    });
  }
  console.log(`Seeded ${events.length} events`);
}

seed().catch(console.error);
