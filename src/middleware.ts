import { defineMiddleware } from 'astro:middleware';

const publicPaths = ['/signin', '/signup'];

export const onRequest = defineMiddleware(async (context, next) => {
  const sessionId = context.cookies.get('session')?.value;
  const { pathname } = context.url;

  if (publicPaths.includes(pathname) || pathname === '/') {
    if (sessionId && pathname === '/') {
      return context.redirect('/dashboard');
    }
    return next();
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

  return next();
});
