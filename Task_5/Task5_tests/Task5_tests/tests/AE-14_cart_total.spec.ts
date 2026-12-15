import { test, expect } from '@playwright/test';
import { prepareSite } from './support';

// Qase: AE-14 · M4 Cart · Critical / High · Positive (EP: valid quantity = 4)
test.beforeEach(async ({ page }) => {
  await prepareSite(page);
  await page.goto('/');
});

test('AE-14 Cart with two products shows correct price, quantity and total', async ({ page }) => {
  // 1. Blue Top, Quantity 4 → Add to cart → Continue Shopping
  await page.getByRole('link', { name: 'Products' }).click();
  await page.locator('.product-image-wrapper').filter({ hasText: 'Blue Top' }).getByRole('link', { name: 'View Product' }).click();
  await expect(page.getByRole('heading', { name: 'Blue Top' })).toBeVisible();
  await page.locator('#quantity').fill('4');
  await expect(page.locator('#quantity')).toHaveValue('4');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('heading', { name: 'Added!' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();

  // 2. Products → Men Tshirt → Add to cart → View Cart
  await page.getByRole('link', { name: 'Products' }).click();
  await page.locator('.productinfo').filter({ hasText: 'Men Tshirt' }).getByText('Add to cart').click();
  await expect(page.getByRole('heading', { name: 'Added!' })).toBeVisible();
  await page.getByRole('link', { name: 'View Cart' }).click();

  // 3. check Price, Quantity, Total
  const rows = page.locator('#cart_info_table tbody tr');
  await expect(rows).toHaveCount(2);

  const blueTop = rows.filter({ hasText: 'Blue Top' });
  await expect(blueTop.locator('.cart_price')).toHaveText('Rs. 500');
  await expect(blueTop.locator('.cart_quantity')).toHaveText('4');
  await expect(blueTop.locator('.cart_total')).toHaveText('Rs. 2000');

  const tshirt = rows.filter({ hasText: 'Men Tshirt' });
  await expect(tshirt.locator('.cart_price')).toHaveText('Rs. 400');
  await expect(tshirt.locator('.cart_quantity')).toHaveText('1');
  await expect(tshirt.locator('.cart_total')).toHaveText('Rs. 400');

  // rule check: total = price × quantity
  const price = Number((await blueTop.locator('.cart_price').innerText()).replace(/\D/g, ''));
  const qty = Number(await blueTop.locator('.cart_quantity').innerText());
  const total = Number((await blueTop.locator('.cart_total').innerText()).replace(/\D/g, ''));
  expect(total).toBe(price * qty);
});
