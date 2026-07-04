import { test, expect } from '@playwright/test';

test.describe('Landing Page Desktop Apps', () => {
  test.beforeEach(async ({ page }) => {
    // Suppress boot video overlay — set localStorage before page scripts run
    await page.addInitScript(() => {
      localStorage.setItem('bootVideoLastPlayed', String(Date.now()));
    });
  });
  test('desktop icons are visible for all six apps', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Calculator' })).toBeVisible();
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Notepad' })).toBeVisible();
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'About System' })).toBeVisible();
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Command Prompt' })).toBeVisible();
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Task Manager' })).toBeVisible();
    await expect(page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Paint' })).toBeVisible();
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

  test('command prompt opens and runs commands', async ({ page }) => {
    await page.goto('/');
    await page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Command Prompt' }).click();
    const cmdDialog = page.getByRole('dialog', { name: 'Command Prompt' });
    await expect(cmdDialog).toBeVisible();
    await expect(cmdDialog.getByText('Type HELP for available commands')).toBeVisible();

    const input = cmdDialog.locator('input');
    await input.fill('help');
    await input.press('Enter');
    await expect(cmdDialog.getByText('HELP        Show this help')).toBeVisible();

    await input.fill('dir');
    await input.press('Enter');
    await expect(cmdDialog.getByText('Directory of')).toBeVisible();

    await input.fill('whoami');
    await input.press('Enter');
    await expect(cmdDialog.getByText('S7\\user')).toBeVisible();

    // exit closes the Command Prompt window
    await input.fill('exit');
    await input.press('Enter');
    await expect(cmdDialog).not.toBeVisible();
  });

  test('command prompt opens from start menu', async ({ page }) => {
    await page.goto('/');
    await page.locator('#start-btn').click();
    await expect(page.locator('#start-menu')).toBeVisible();
    await page.locator('.start-menu-item').filter({ hasText: 'Command Prompt' }).click();
    const cmdDialog = page.getByRole('dialog', { name: 'Command Prompt' });
    await expect(cmdDialog).toBeVisible();
    await expect(cmdDialog.getByText('Type HELP for available commands')).toBeVisible();
  });

  test('paint opens and canvas drawing works', async ({ page }) => {
    await page.goto('/');
    await page.locator('.desktop-apps .desktop-icon').filter({ hasText: 'Paint' }).click();
    const paintDialog = page.getByRole('dialog', { name: 'Paint' });
    await expect(paintDialog).toBeVisible();

    // Canvas element is present
    const canvas = paintDialog.locator('canvas');
    await expect(canvas).toBeVisible();

    // Color picker and brush size controls exist
    await expect(paintDialog.locator('input[type="color"]')).toBeVisible();
    await expect(paintDialog.locator('input[type="range"]')).toBeVisible();

    // Perform a draw action: mousedown + mousemove + mouseup
    const box = await canvas.boundingBox();
    if (box) {
      const cx = box.x + box.width / 2;
      const cy = box.y + box.height / 2;
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await page.mouse.move(cx + 20, cy + 20, { steps: 5 });
      await page.mouse.up();
    }

    // Clear button exists and clickable
    await paintDialog.getByRole('button', { name: 'Clear' }).click();
  });

  test('paint opens from start menu', async ({ page }) => {
    await page.goto('/');
    await page.locator('#start-btn').click();
    await expect(page.locator('#start-menu')).toBeVisible();
    await page.locator('.start-menu-item').filter({ hasText: 'Paint' }).click();
    await expect(page.getByRole('dialog', { name: 'Paint' })).toBeVisible();
  });
});
