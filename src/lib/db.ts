import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from '../../db/schema';

const url = import.meta.env.TURSO_DATABASE_URL;
if (!url) throw new Error('TURSO_DATABASE_URL environment variable is not set');

const client = createClient({
  url,
  authToken: import.meta.env.TURSO_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });
