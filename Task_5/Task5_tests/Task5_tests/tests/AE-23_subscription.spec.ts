import { test, expect } from '@playwright/test';
import { prepareSite } from './support';

// Qase: AE-23 · M7 Subscription · Minor / Low · Positive
test.beforeEach(async ({ page }) => {
  await prepareSite(page);
  await page.goto('/');
});

test('AE-23 Subscription from the footer with a valid email shows a success message', async ({ page }) => {
  // 1. footer → SUBSCRIPTION
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: 'Subscription' })).toBeVisible();

  // 2. email → arrow button
  await page.getByPlaceholder('Your email address').fill(`en+${Date.now()}@example.com`);
  await page.locator('#subscribe').click();
  await expect(page.getByText('You have been successfully subscribed!')).toBeVisible();
});
