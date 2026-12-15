import { defineConfig, devices } from '@playwright/test';

// Test plan AE-TP-01, section 5.8.2: Playwright Test, TypeScript, Chromium, HTML report
export default defineConfig({
  testDir: './tests',
  timeout: 90_000,                 // public site + ads can be slow
  expect: { timeout: 10_000 },     // web-first assertions retry up to 10 s
  fullyParallel: false,
  workers: 1,                      // one test at a time: easier to watch, kinder to the public site
  retries: 0,                      // flaky tests are fixed, not hidden (5.8.4)
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.automationexercise.com',
    testIdAttribute: 'data-qa',    // Automation Exercise uses data-qa="…" attributes
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1366, height: 900 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 900 } } },
  ],
});
