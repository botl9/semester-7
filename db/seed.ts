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
    const id = crypto.randomUUID();
    await db.insert(schema.subjects).values({ id, ...s });
    console.log(`  ${s.code} ${s.title}`);
  }
  console.log('Seeded 9 subjects');
}

seed().catch(console.error);
