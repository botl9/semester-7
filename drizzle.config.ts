import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './db/schema.ts',
  out: './drizzle',
  dialect: 'turso',
  dbCredentials: {
    url: process.env.TURSO_DATABASE_URL ?? (() => { throw new Error('TURSO_DATABASE_URL environment variable is not set') })(),
    authToken: process.env.TURSO_AUTH_TOKEN,
  },
});
