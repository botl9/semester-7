import { test, expect } from '@playwright/test';

test.describe('Schedule', () => {
  test('calendar page loads', async ({ page }) => {
    await page.goto('/schedule');
    await expect(page.getByRole('heading', { name: 'Schedule' })).toBeVisible();
  });

  test('shows events on calendar', async ({ page }) => {
    await page.goto('/schedule');
    await expect(page.getByText('CIE 1').first()).toBeVisible();
    await expect(page.getByText('CIE 2').first()).toBeVisible();
  });

  test('shows assignment due dates on calendar', async ({ page }) => {
    await page.goto('/schedule');
    await expect(page.getByText('Assignment 1').first()).toBeVisible({ timeout: 5000 });
  });

  test('shows upcoming section', async ({ page }) => {
    await page.goto('/schedule');
    await expect(page.getByText('Upcoming')).toBeVisible();
  });

  test('admin can navigate to add event page', async ({ page }) => {
    await page.goto('/schedule');
    await page.getByRole('link', { name: '+ Add Event' }).click();
    await page.waitForURL('/events/add');
    await expect(page.getByRole('heading', { name: 'Add Event' })).toBeVisible();
  });

  test.describe('Event CRUD (admin)', () => {
    test('adds a new event and shows it on schedule', async ({ page }) => {
      await page.goto('/events/add');
      await page.selectOption('select[name="subjectId"]', 'U23CS701');
      await page.fill('input[name="title"]', 'Test Event E2E');
      await page.fill('input[name="date"]', '2026-12-25');
      await page.getByRole('button', { name: 'Add event' }).click();
      await page.waitForURL('/schedule');
      await expect(page.getByText('Test Event E2E')).toBeVisible();
    });
  });
});
