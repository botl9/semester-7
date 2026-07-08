import { test, expect } from '@playwright/test';

test.describe('Experiment Guides', () => {
  test('lab subject page shows Guide column', async ({ page }) => {
    await page.goto('/subjects/U23CM7L2');
    await expect(page.getByRole('columnheader', { name: 'Guide' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Read' }).first()).toBeVisible();
  });

  test('guide page loads with rendered markdown content', async ({ page }) => {
    await page.goto('/subjects/U23CM7L2/experiments/exp-01');
    await expect(page.getByRole('heading', { name: /Creating Tensors/i })).toBeVisible();
    await expect(page.getByText('Tensors are the fundamental data')).toBeVisible();
    await expect(page.locator('pre code')).toHaveCount(4);
    await expect(page.getByText('U23CM7L2 — Experiment 01')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back' })).toBeVisible();
  });

  test('guide page renders LaTeX math', async ({ page }) => {
    await page.goto('/subjects/U23CM7L2/experiments/exp-01');
    await expect(page.locator('.katex').first()).toBeVisible();
  });

  test('navigating to nonexistent guide redirects', async ({ page }) => {
    await page.goto('/subjects/U23CM7L2/experiments/exp-99');
    await page.waitForURL(/\/404|\/signin/);
  });

  test('guide page for L2 subject loads', async ({ page }) => {
    await page.goto('/subjects/U23CS7L2/experiments/exp-01');
    await expect(page.getByText('U23CS7L2 — Experiment 01')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back' })).toBeVisible();
  });
});
