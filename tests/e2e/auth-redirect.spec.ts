import { test, expect } from '@playwright/test';

test.describe('Authenticated Redirect', () => {
  test('redirects authenticated user from /signin to /dashboard', async ({ page }) => {
    await page.goto('/signin');
    await expect(page).toHaveURL('/dashboard');
  });

  test('redirects authenticated user from /signup to /dashboard', async ({ page }) => {
    await page.goto('/signup');
    await expect(page).toHaveURL('/dashboard');
  });
});
