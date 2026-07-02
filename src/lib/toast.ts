import type { AstroCookies } from 'astro';

export function setToastCookie(
  cookies: AstroCookies,
  message: string,
  type: 'success' | 'error' | 'warning' = 'success'
): void {
  cookies.set('_toast', message, { path: '/', maxAge: 10, httpOnly: false });
  cookies.set('_toast_type', type, { path: '/', maxAge: 10, httpOnly: false });
}
