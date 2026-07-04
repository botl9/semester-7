import { defineMiddleware } from 'astro:middleware';
import { lt } from 'drizzle-orm';
import { db } from './lib/db';
import { sessions } from '../db/schema';

const publicPaths = ['/signin', '/signup'];

interface RateLimitEntry {
  count: number;
  windowStart: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

const AUTH_WINDOW_MS = 30000;
const AUTH_MAX_ATTEMPTS = 5;
const GENERAL_WINDOW_MS = 60000;
const GENERAL_MAX_REQUESTS = 100;
const CLEANUP_INTERVAL_MS = 600000;
const CACHE_TTL_MS = 3600000;

let lastSessionCleanup = 0;

function getClientIp(context: any): string {
  return context.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || context.request.headers.get('x-real-ip')
    || context.clientAddress
    || 'unknown';
}

function isAuthRoute(pathname: string): boolean {
  return pathname === '/signin' || pathname === '/signup';
}

function isMutationMethod(method: string): boolean {
  return ['POST', 'PUT', 'DELETE', 'PATCH'].includes(method);
}

function checkRateLimit(ip: string, type: 'auth' | 'general'): boolean {
  const key = `${type}:${ip}`;
  const now = Date.now();
  const windowMs = type === 'auth' ? AUTH_WINDOW_MS : GENERAL_WINDOW_MS;
  const maxRequests = type === 'auth' ? AUTH_MAX_ATTEMPTS : GENERAL_MAX_REQUESTS;

  const entry = rateLimitStore.get(key);
  if (!entry || now - entry.windowStart > windowMs) {
    rateLimitStore.set(key, { count: 1, windowStart: now });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count++;
  return true;
}

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore) {
    if (now - entry.windowStart > CACHE_TTL_MS) rateLimitStore.delete(key);
  }
}, CLEANUP_INTERVAL_MS);

async function cleanupStaleSessions(): Promise<void> {
  try {
    await db.delete(sessions).where(lt(sessions.expiresAt, new Date()));
  } catch {
    // Non-critical, proceed
  }
}

function addSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https:; frame-src https://www.youtube.com;"
  );
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function checkOrigin(context: any): boolean {
  if (!isMutationMethod(context.request.method)) return true;
  const contentType = context.request.headers.get('content-type') || '';
  if (!contentType.includes('application/x-www-form-urlencoded')
    && !contentType.includes('multipart/form-data')
    && !contentType.includes('text/plain')) {
    return true;
  }
  const origin = context.request.headers.get('origin');
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    const forwardedHost = context.request.headers.get('x-forwarded-host');
    const host = forwardedHost || context.request.headers.get('host') || '';
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export const onRequest = defineMiddleware(async (context, next) => {
  const sessionId = context.cookies.get('session')?.value;
  const { pathname } = context.url;
  const ip = getClientIp(context);

  if (isAuthRoute(pathname) && context.request.method === 'POST') {
    if (!checkRateLimit(ip, 'auth')) {
      return new Response('Too many attempts. Try again later.', { status: 429 });
    }
  }

  if (isMutationMethod(context.request.method) && !checkOrigin(context)) {
    return new Response('Cross-site request forbidden', { status: 403 });
  }

  if (Date.now() - lastSessionCleanup > CLEANUP_INTERVAL_MS) {
    lastSessionCleanup = Date.now();
    await cleanupStaleSessions();
  }

  if (publicPaths.includes(pathname) || pathname === '/') {
    // Redirect authenticated users away from signin/signup pages
    if (sessionId && pathname !== '/') {
      const { getCurrentUser } = await import('./lib/auth');
      const user = await getCurrentUser(sessionId);
      if (user) {
        return context.redirect('/dashboard');
      }
    }
    const response = await next();
    return addSecurityHeaders(response);
  }

  if (!sessionId) {
    return context.redirect('/signin');
  }

  const { getCurrentUser } = await import('./lib/auth');
  const user = await getCurrentUser(sessionId);

  if (!user) {
    context.cookies.delete('session', { path: '/' });
    return context.redirect('/signin');
  }

  context.locals.user = user;
  context.locals.userId = user.id;
  context.locals.isAdmin = !!user.isAdmin;

  const response = await next();
  return addSecurityHeaders(response);
});
