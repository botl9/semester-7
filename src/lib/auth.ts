import bcrypt from 'bcryptjs';
import { db } from './db';
import { users, sessions } from '../../db/schema';
import { eq } from 'drizzle-orm';

const SESSION_DURATION_DAYS = 30;

export async function hashPin(pin: string): Promise<string> {
  return bcrypt.hash(pin, 10);
}

export async function verifyPin(pin: string, hash: string): Promise<boolean> {
  return bcrypt.compare(pin, hash);
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function generateSessionToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function createUser(username: string, pin: string, isAdmin = false) {
  const pinHash = await hashPin(pin);
  const id = generateId();

  await db.insert(users).values({
    id,
    username,
    pinHash,
    isAdmin,
    createdAt: new Date(),
  });

  return id;
}

export async function authenticateUser(username: string, pin: string) {
  const [user] = await db.select().from(users).where(eq(users.username, username));
  if (!user) return null;

  const valid = await verifyPin(pin, user.pinHash);
  if (!valid) return null;

  return user;
}

export async function createSession(userId: string) {
  const id = generateSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000);

  await db.insert(sessions).values({ id, userId, expiresAt });

  return { id, expiresAt };
}

export async function validateSession(sessionId: string) {
  const [session] = await db.select().from(sessions).where(eq(sessions.id, sessionId));
  if (!session) return null;
  if (session.expiresAt < new Date()) {
    await db.delete(sessions).where(eq(sessions.id, sessionId));
    return null;
  }
  return session;
}

export async function getCurrentUser(sessionId: string) {
  const session = await validateSession(sessionId);
  if (!session) return null;

  const [user] = await db.select().from(users).where(eq(users.id, session.userId));
  return user || null;
}

export async function deleteSession(sessionId: string) {
  await db.delete(sessions).where(eq(sessions.id, sessionId));
}
