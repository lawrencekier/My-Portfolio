import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('public routes and direct unavailable links are honest and usable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /a portfolio, in the making/i })).toBeVisible();
  await page.getByRole('link', { name: 'Explore projects' }).click();
  await expect(page.getByRole('heading', { name: 'No projects published yet.' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Selected projects.' })).toBeVisible();
  await page.goto('/blog');
  await expect(page.getByRole('heading', { name: 'No articles published yet.' })).toBeVisible();
  await page.goto('/projects/private-project');
  await expect(page.getByRole('heading', { name: 'A little off the map.' })).toBeVisible();
});

test('device default and saved themes survive routes and refresh', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Light theme', exact: true }).click();
  await page.getByRole('link', { name: 'Local workspace preview' }).click();
  await expect(page.getByText('Local development preview', { exact: true })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'System theme', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('theme initialization runs before the React entry point', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio.theme', 'dark'));
  await page.route('**/src/main.tsx', (route) => route.abort());
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('#root')).toBeEmpty();
});

test('navigation works with keyboard and the mobile disclosure', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  const mobile = (page.viewportSize()?.width ?? 1440) <= 850;
  if (mobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
    await page.getByRole('button', { name: 'Open navigation' }).click();
  }
  const navigation = page.getByRole('navigation', { name: mobile ? 'Mobile navigation' : 'Primary navigation', exact: true });
  await navigation.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Selected projects.' })).toBeVisible();
  if (mobile) await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#main-content')).toBeFocused();
});

test('public and workspace layouts have no horizontal overflow', async ({ page }) => {
  for (const path of ['/', '/projects', '/blog', '/admin/dashboard', '/admin/settings']) {
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test('reduced motion keeps content visible and removes smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /a portfolio, in the making/i })).toBeVisible();
  expect(await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior)).toBe('auto');
  expect(await page.locator('.hero').evaluate((element) => parseFloat(getComputedStyle(element).animationDuration))).toBeLessThanOrEqual(.001);
});

test('denied browser storage does not break theme controls', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Storage denied', 'SecurityError'); } });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('link', { name: 'Explore projects' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('workspace connection failures can retry against the local API', async ({ page }) => {
  await page.route('**/api/health', (route) => route.fulfill({ status: 503, contentType: 'application/json', body: '{}' }));
  await page.goto('/admin/dashboard');
  await expect(page.getByText('API unavailable', { exact: true })).toBeVisible();
  await page.unroute('**/api/health');
  await page.getByRole('button', { name: 'Check API connection again' }).click();
  await expect(page.getByText('API reachable', { exact: true })).toBeVisible();
});

for (const theme of ['light', 'dark'] as const) {
  test(`public and admin previews pass automated accessibility checks in ${theme}`, async ({ page }) => {
    for (const path of ['/', '/admin/dashboard']) {
      await page.goto(path);
      await page.getByRole('button', { name: `${theme === 'light' ? 'Light' : 'Dark'} theme`, exact: true }).click();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations).toEqual([]);
    }
  });
}
