import { test, expect } from '@playwright/test';

test.describe('Resources', () => {
  test('YT link add page loads from subject page', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await page.locator('a[href*="/yt-links/add"]').first().click();
    await expect(page.getByRole('heading', { name: 'Add Topic Video' })).toBeVisible();
  });

  test('resource add page loads from subject page', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await page.locator('a[href*="/resources/add"]').first().click();
    await expect(page.getByRole('heading', { name: 'Resource' })).toBeVisible();
  });
});
