import { test, expect } from '@playwright/test';

test.describe('Pomodoro', () => {
  test('dashboard shows pomodoro timer', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByText('Pomodoro Timer')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Focus' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Break' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'History' })).toBeVisible();
    await expect(page.getByPlaceholder('What are you working on?')).toBeVisible();
  });

  test('pomodoro timer has start and reset buttons', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
  });

  test('history page loads with grand total and month grouping', async ({ page }) => {
    await page.goto('/pomodoro/history');
    await expect(page.getByText('Pomodoro History', { exact: true })).toBeVisible();
    await expect(page.getByText('Grand total:')).toBeVisible();
    await expect(page.getByText('Sessions:')).toBeVisible();
  });

  test('history page shows session data for current month', async ({ page }) => {
    await page.goto('/pomodoro/history');
    await expect(page.getByText('Studying Distributed Systems')).toBeVisible();
    await expect(page.getByRole('cell', { name: '25m' }).first()).toBeVisible();
    await expect(page.getByText('Focus').first()).toBeVisible();
    await expect(page.getByText('Break').first()).toBeVisible();
  });

  test('history page has back link to dashboard', async ({ page }) => {
    await page.goto('/pomodoro/history');
    await expect(page.getByRole('link', { name: /Dashboard/i })).toBeVisible();
  });
});
