import { test, expect } from '@playwright/test';

test.describe('Landing Page Desktop Apps', () => {
  test('desktop icons are visible for all three apps', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Calculator' })).toBeVisible();
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Notepad' })).toBeVisible();
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'About System' })).toBeVisible();
  });

  test('calculator opens from desktop icon and performs arithmetic', async ({ page }) => {
    await page.goto('/');
    await page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Calculator' }).click();
    await expect(page.getByRole('dialog', { name: 'Calculator' })).toBeVisible();
    await page.locator('button.win-button').filter({ hasText: '3' }).click();
    await page.getByRole('button', { name: '+', exact: true }).click();
    await page.locator('button.win-button').filter({ hasText: '2' }).click();
    await page.getByRole('button', { name: '=', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'Calculator' }).getByText('5').first()).toBeVisible();
  });

  test('start menu opens and launches notepad', async ({ page }) => {
    await page.goto('/');
    await page.locator('#start-btn').click();
    await expect(page.locator('#start-menu')).toBeVisible();
    await page.locator('.start-menu-item').filter({ hasText: 'Notepad' }).click();
    await expect(page.getByRole('dialog', { name: 'Notepad - Untitled' })).toBeVisible();
    await page.locator('textarea').fill('hello');
    await expect(page.getByText('Unsaved')).toBeVisible();
  });

  test('about system shows system information', async ({ page }) => {
    await page.goto('/');
    await page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'About System' }).click();
    await expect(page.getByRole('dialog', { name: 'About System' })).toBeVisible();
    await expect(page.getByText('Version 1.0')).toBeVisible();
    await expect(page.getByText('Operating System')).toBeVisible();
  });
});
