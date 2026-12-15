import { test, expect } from '@playwright/test';
import { prepareSite } from './support';

// Qase: AE-6 · M2 Search · Major / High · Positive (EP: partial word)
test.beforeEach(async ({ page }) => {
  await prepareSite(page);
  await page.goto('/');
});

test('AE-6 Search by the partial word "top" shows matching products', async ({ page }) => {
  // 1. Products page
  await page.getByRole('link', { name: 'Products' }).click();
  await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();

  // 2. search "top"
  await page.getByPlaceholder('Search Product').fill('top');
  await page.locator('#submit_search').click();

  // expected: SEARCHED PRODUCTS, tops are shown, unrelated products are not
  await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
  const names = page.locator('.features_items .productinfo p');
  await expect(names.first()).toBeVisible();
  await expect(names.filter({ hasText: 'Blue Top' })).toHaveCount(1);
  await expect(names.filter({ hasText: /top/i }).first()).toBeVisible();
  await expect(names.filter({ hasText: 'Men Tshirt' })).toHaveCount(0);
  await expect(names.filter({ hasText: 'Sleeveless Dress' })).toHaveCount(0);
  await expect(names.filter({ hasText: 'Soft Stretch Jeans' })).toHaveCount(0);
});
