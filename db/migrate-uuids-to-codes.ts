import { createClient } from '@libsql/client';

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;
if (!url) throw new Error('TURSO_DATABASE_URL environment variable is not set');

const client = createClient({ url, authToken });

const tables = ['cie_marks', 'assignments', 'surprise_tests', 'yt_links', 'resources', 'cie_schedule', 'notes', 'unit_topics'];

async function migrate() {
  console.log('Migrating subject IDs from UUIDs to codes...\n');

  await client.execute({ sql: 'PRAGMA foreign_keys = OFF', args: [] });

  for (const table of tables) {
    const result = await client.execute({
      sql: `UPDATE ${table} SET subject_id = (SELECT code FROM subjects WHERE subjects.id = subject_id) WHERE subject_id IN (SELECT id FROM subjects WHERE id != code)`,
      args: [],
    });
    console.log(`  ${table}: ${result.rowsAffected} rows updated`);
  }

  const subjectResult = await client.execute({
    sql: "UPDATE subjects SET id = code WHERE id != code",
    args: [],
  });
  console.log(`  subjects: ${subjectResult.rowsAffected} rows updated\n`);

  await client.execute({ sql: 'PRAGMA foreign_keys = ON', args: [] });

  const remaining = await client.execute({
    sql: "SELECT id, code FROM subjects WHERE id != code",
    args: [],
  });
  if (remaining.rows.length === 0) {
    console.log('Done. All subject IDs are now codes.');
  } else {
    console.log('Warning: some subjects still have UUIDs:', remaining.rows);
  }
}

migrate().catch(console.error).finally(() => client.close());
