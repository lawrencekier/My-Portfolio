import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

test('production excludes the unfinished admin route', async ({ page }) => {
  await page.goto('/admin/dashboard');
  await expect(page.getByRole('heading', { name: 'A little off the map.' })).toBeVisible();
  await expect(page.getByText('Local development preview', { exact: true })).toHaveCount(0);
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Local workspace preview' })).toHaveCount(0);
});

test('production JavaScript contains no workspace-preview module', () => {
  const directory = resolve('frontend/dist/assets');
  const scripts = readdirSync(directory).filter((file) => file.endsWith('.js'));
  expect(scripts.length).toBeGreaterThan(0);
  for (const script of scripts) {
    expect(script).not.toContain('AdminRoutes');
    const content = readFileSync(resolve(directory, script), 'utf8');
    expect(content).not.toContain('Local development preview');
    expect(content).not.toContain('Process liveness only. Content storage is not connected.');
  }
});
