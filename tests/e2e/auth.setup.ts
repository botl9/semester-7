import { test as setup, expect } from '@playwright/test';

const authFile = '.auth/admin.json';

setup('authenticate as admin', async ({ page }) => {
  await page.goto('/signin');
  await page.fill('input[name="username"]', 'admin');
  await page.fill('input[name="pin"]', '1234');
  await page.click('button[type="submit"]');
  await page.waitForURL('/dashboard');
  await page.context().storageState({ path: authFile });
});
