import { test, expect } from '@playwright/test';

test.describe('Subject Page', () => {
  test('theory subject page loads with correct title', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByRole('heading', { name: 'Distributed Systems' })).toBeVisible();
    await expect(page.getByText('U23CS701').first()).toBeVisible();
  });

  test('lab subject page loads with experiment table', async ({ page }) => {
    await page.goto('/subjects/U23CS7L1');
    await expect(page.getByRole('heading', { name: 'Deep Learning Technique Lab' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Understood' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Record', exact: true })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Observation' })).toBeVisible();
  });

  test('shows CIE progress section for theory subjects', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByText('CIE Progress')).toBeVisible();
  });

  test('shows schedule section with events', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByRole('main').getByText('Schedule')).toBeVisible();
    await expect(page.getByRole('main').getByText('CIE 1').first()).toBeVisible();
    await expect(page.getByRole('main').getByText('CIE 2').first()).toBeVisible();
  });

  test('shows assignments section', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByText('Assignments')).toBeVisible();
  });

  test('shows surprise tests section with date column', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByText('Surprise Tests')).toBeVisible();
    await expect(page.getByText('Done')).toBeVisible();
    await expect(page.getByText('8/10')).toBeVisible();
  });

  test('shows YT links section', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByText('Topic Videos')).toBeVisible();
    await expect(page.getByText('Test Video')).toBeVisible();
    await expect(page.getByText('[Self]')).toBeVisible();
  });

  test('shows resources section', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByText('Resources', { exact: true })).toBeVisible();
    await expect(page.getByText('Test Resource').first()).toBeVisible();
  });

  test('shows notes section', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByText('Notes', { exact: true })).toBeVisible();
  });

  test('shows internal total for theory subjects', async ({ page }) => {
    await page.goto('/subjects/U23CS701');
    await expect(page.getByText('Internal Total')).toBeVisible();
  });

  test('major project shows phases and hides AT/ST', async ({ page }) => {
    await page.goto('/subjects/U23CS7P1');
    await expect(page.getByRole('heading', { name: 'Major Project' })).toBeVisible();
    await expect(page.getByText('Phases', { exact: true })).toBeVisible();
    await expect(page.getByText('Phase 0', { exact: true })).toBeVisible();
    await expect(page.getByText('Requirements & Planning').first()).toBeVisible();
    await expect(page.getByText('Phase 6', { exact: true })).toBeVisible();
    await expect(page.getByText('Assignments', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Surprise Tests', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Internal Total')).toHaveCount(0);
  });

  test.describe('Lab experiment toggles', () => {
    test('checkbox shows checked state for learned experiment', async ({ page }) => {
      await page.goto('/subjects/U23CS7L1');
      const firstCheckbox = page.locator('button').filter({ has: page.locator('text=✓') }).first();
      await expect(firstCheckbox).toBeVisible({ timeout: 5000 });
    });
  });
});
