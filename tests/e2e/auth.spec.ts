import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('redirects to signin when not authenticated', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForURL('/signin');
  });

  test('signs in with correct credentials', async ({ page }) => {
    await page.goto('/signin');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="pin"]', '1234');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('shows error with wrong PIN', async ({ page }) => {
    await page.goto('/signin');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="pin"]', '0000');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/signin');
  });

  test('shows error with nonexistent user', async ({ page }) => {
    await page.goto('/signin');
    await page.fill('input[name="username"]', 'nobody');
    await page.fill('input[name="pin"]', '1234');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/signin');
  });
});
