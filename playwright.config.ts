import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './frontend/tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'retain-on-failure', screenshot: 'only-on-failure', headless: true },
  webServer: [
    { command: 'npm run dev', url: 'http://127.0.0.1:5173/api/health', reuseExistingServer: !process.env.CI, timeout: 60000 },
    { command: 'npm run preview', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI, timeout: 30000 },
  ],
  projects: [
    { name: 'desktop', testMatch: 'foundation.spec.ts', use: { browserName: 'chromium', viewport: { width: 1440, height: 1000 }, baseURL: 'http://127.0.0.1:5173' } },
    { name: 'tablet', testMatch: 'foundation.spec.ts', use: { browserName: 'chromium', viewport: { width: 820, height: 1180 }, hasTouch: true, baseURL: 'http://127.0.0.1:5173' } },
    { name: 'phone', testMatch: 'foundation.spec.ts', use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, baseURL: 'http://127.0.0.1:5173' } },
    { name: 'production', testMatch: 'production.spec.ts', use: { browserName: 'chromium', viewport: { width: 1440, height: 1000 }, baseURL: 'http://127.0.0.1:4173' } },
  ],
});
