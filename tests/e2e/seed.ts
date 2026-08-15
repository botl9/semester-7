import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from '../../db/schema';
import bcrypt from 'bcryptjs';

const dbUrl = process.env.TURSO_DATABASE_URL || 'file:./test.db';

async function seed() {
  const client = createClient({ url: dbUrl });
  const db = drizzle(client, { schema });

  const adminPinHash = await bcrypt.hash('1234', 10);
  const userPinHash = await bcrypt.hash('5678', 10);
  const now = new Date();

  await db.insert(schema.users).values([
    { id: 'admin-1', username: 'admin', pinHash: adminPinHash, isAdmin: true, createdAt: now },
    { id: 'user-1', username: 'testuser', pinHash: userPinHash, isAdmin: false, createdAt: now },
  ]);
  console.log('Seeded users');

  const subjectsData = [
    { id: 'U23CS701', code: 'U23CS701', title: 'Distributed Systems', credits: 3, category: 'PCC', sortOrder: 1 },
    { id: 'U23CS702', code: 'U23CS702', title: 'Deep Learning Technique', credits: 3, category: 'PCC', sortOrder: 2 },
    { id: 'U23CS703', code: 'U23CS703', title: 'Full Stack Web Development', credits: 2, category: 'PCC', sortOrder: 3 },
    { id: 'U23CS704', code: 'U23CS704', title: 'Cryptography and Network Security', credits: 3, category: 'PCC', sortOrder: 4 },
    { id: 'U23EC703', code: 'U23EC703', title: 'Internet of Things', credits: 3, category: 'PEC', sortOrder: 5 },
    { id: 'U23CS706', code: 'U23CS706', title: 'Data Mining', credits: 3, category: 'OEC', sortOrder: 6 },
    { id: 'U23CS7L1', code: 'U23CS7L1', title: 'Deep Learning Technique Lab', credits: 1.5, category: 'PCC', sortOrder: 7 },
    { id: 'U23CS7L2', code: 'U23CS7L2', title: 'Full Stack Web Development Lab', credits: 1.5, category: 'PCC', sortOrder: 8 },
    { id: 'U23CS7P1', code: 'U23CS7P1', title: 'Major Project', credits: 2, category: 'PROJ', sortOrder: 9 },
  ];

  for (const s of subjectsData) {
    await db.insert(schema.subjects).values(s).onConflictDoNothing();
  }
  console.log('Seeded subjects');

  const eventsData = [
    { subjectId: 'U23CS701', title: 'CIE 1', date: new Date('2026-08-18') },
    { subjectId: 'U23CS702', title: 'CIE 1', date: new Date('2026-08-19') },
    { subjectId: 'U23CS701', title: 'CIE 2', date: new Date('2026-10-20') },
    { subjectId: 'U23CS702', title: 'CIE 2', date: new Date('2026-10-21') },
    { subjectId: 'U23CS7L1', title: 'Lab Internal CIE 1', date: new Date('2026-08-25') },
    { subjectId: 'U23CS7L1', title: 'Lab Internal CIE 2', date: new Date('2026-10-27') },
    { subjectId: 'U23CS701', title: 'SEE', date: new Date('2026-12-05') },
  ];

  for (const e of eventsData) {
    await db.insert(schema.events).values({
      id: crypto.randomUUID(),
      subjectId: e.subjectId,
      title: e.title,
      date: e.date,
      createdAt: now,
      createdBy: 'admin-1',
    });
  }
  console.log('Seeded events');

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 5);

  await db.insert(schema.assignments).values([{
    id: crypto.randomUUID(),
    userId: 'user-1',
    subjectId: 'U23CS701',
    assignmentNo: 1,
    submitted: false,
    marks: null,
    dueDate: futureDate,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    subjectId: 'U23CS701',
    assignmentNo: 1,
    submitted: false,
    marks: null,
    dueDate: futureDate,
  }]);
  console.log('Seeded assignments');

  await db.insert(schema.surpriseTests).values([{
    id: crypto.randomUUID(),
    userId: 'user-1',
    subjectId: 'U23CS701',
    testNo: '1',
    attended: true,
    marks: 8,
    maxMarks: 10,
    date: futureDate,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    subjectId: 'U23CS701',
    testNo: '1',
    attended: true,
    marks: 8,
    maxMarks: 10,
    date: futureDate,
  }]);
  console.log('Seeded surprise tests');

  await db.insert(schema.cieMarks).values([{
    id: crypto.randomUUID(),
    userId: 'user-1',
    subjectId: 'U23CS701',
    examNo: 1,
    marksObtained: 15,
    maxMarks: 20,
    date: now,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    subjectId: 'U23CS701',
    examNo: 1,
    marksObtained: 15,
    maxMarks: 20,
    date: now,
  }]);
  console.log('Seeded CIE marks');

  await db.insert(schema.ytLinks).values([{
    id: crypto.randomUUID(),
    userId: 'user-1',
    subjectId: 'U23CS701',
    title: 'Test Video',
    url: 'https://youtube.com/watch?v=test',
    topic: 'Distributed Systems intro',
    tags: 'self,important',
    createdAt: now,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    subjectId: 'U23CS701',
    title: 'Test Video',
    url: 'https://youtube.com/watch?v=test',
    topic: 'Distributed Systems intro',
    tags: 'self,important',
    createdAt: now,
  }]);
  console.log('Seeded YT links');

  await db.insert(schema.resources).values([{
    id: crypto.randomUUID(),
    userId: 'user-1',
    subjectId: 'U23CS701',
    title: 'Test Resource',
    type: 'link',
    url: 'https://example.com/resource',
    description: 'A test resource',
    createdAt: now,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    subjectId: 'U23CS701',
    title: 'Test Resource',
    type: 'link',
    url: 'https://example.com/resource',
    description: 'A test resource',
    createdAt: now,
  }]);
  console.log('Seeded resources');

  await db.insert(schema.notes).values([{
    id: crypto.randomUUID(),
    userId: 'user-1',
    subjectId: 'U23CS701',
    title: 'Test Note',
    content: '# Test Notes',
    createdAt: now,
    updatedAt: now,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    subjectId: 'U23CS701',
    title: 'Test Note',
    content: '# Test Notes',
    createdAt: now,
    updatedAt: now,
  }]);
  console.log('Seeded notes');

  await db.insert(schema.labExperiments).values([{
    id: crypto.randomUUID(),
    userId: 'user-1',
    subjectId: 'U23CS7L1',
    experimentNo: 1,
    learned: true,
    recordWritten: false,
    observationWritten: false,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    subjectId: 'U23CS7L1',
    experimentNo: 1,
    learned: true,
    recordWritten: false,
    observationWritten: false,
  }]);
  console.log('Seeded lab experiments');

  const twoMonthsAgo = new Date(now);
  twoMonthsAgo.setMonth(now.getMonth() - 2);
  const oneMonthAgo = new Date(now);
  oneMonthAgo.setMonth(now.getMonth() - 1);

  await db.insert(schema.pomodoroSessions).values([{
    id: crypto.randomUUID(),
    userId: 'admin-1',
    topic: 'Studying Distributed Systems',
    durationMinutes: 25,
    actualSeconds: 1500,
    source: 'focus',
    completedAt: now,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    topic: 'Break',
    durationMinutes: 5,
    actualSeconds: 300,
    source: 'break',
    completedAt: new Date(now.getTime() + 60000),
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    topic: 'Deep Learning revision',
    durationMinutes: 25,
    actualSeconds: 1440,
    source: 'focus',
    completedAt: oneMonthAgo,
  }, {
    id: crypto.randomUUID(),
    userId: 'admin-1',
    topic: 'DBMS prep',
    durationMinutes: 25,
    actualSeconds: 1380,
    source: 'focus',
    completedAt: twoMonthsAgo,
  }, {
    id: crypto.randomUUID(),
    userId: 'user-1',
    topic: 'Full Stack project',
    durationMinutes: 25,
    actualSeconds: 1500,
    source: 'focus',
    completedAt: now,
  }]);
  console.log('Seeded pomodoro sessions');

  client.close();
  console.log('Seed complete');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
