import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
  test('loads and shows subject count', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByText('9 subjects')).toBeVisible();
  });

  test('shows navigation links', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('link', { name: 'Schedule' })).toBeVisible();
  });

  test('subject cards link to subject pages', async ({ page }) => {
    await page.goto('/dashboard');
    const dsLink = page.locator('a[href="/subjects/U23CS701"]').first();
    await expect(dsLink).toBeVisible();
  });
});
