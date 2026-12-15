import { test, expect } from '@playwright/test';
import { prepareSite, newUser, createAccountViaApi, deleteAccountViaApi, login } from './support';

// Qase: AE-17 · M5 Checkout · Critical / High · E2E
const user = newUser();

test.beforeEach(async ({ page, request }) => {
  await prepareSite(page);
  await createAccountViaApi(request, user);              // precondition: registered user with an address
  await login(page, user.email, user.password);          // precondition: logged in
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();
  // precondition: Blue Top (Quantity 1) in the cart
  await page.goto('/product_details/1');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('heading', { name: 'Added!' })).toBeVisible();
});

test.afterEach(async ({ request }) => {
  await deleteAccountViaApi(request, user);              // cleanup
});

test('AE-17 Full order with a valid card is confirmed', async ({ page }) => {
  // 1. Cart → Proceed To Checkout
  await page.getByRole('link', { name: 'View Cart' }).click();
  await page.getByText('Proceed To Checkout').click();
  await expect(page.getByRole('heading', { name: 'Address Details' })).toBeVisible();
  await expect(page.locator('#address_delivery')).toContainText(user.address);
  await expect(page.getByRole('heading', { name: 'Review Your Order' })).toBeVisible();
  await expect(page.locator('#cart_info')).toContainText('Blue Top');

  // 2. comment → Place Order
  await page.locator('textarea[name="message"]').fill('ტესტ შეკვეთა');
  await page.getByRole('link', { name: 'Place Order' }).click();
  await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();

  // 3. card details
  await page.getByTestId('name-on-card').fill('Elene Test');
  await page.getByTestId('card-number').fill('4111111111111111');
  await page.getByTestId('cvc').fill('123');
  await page.getByTestId('expiry-month').fill('12');
  await page.getByTestId('expiry-year').fill('2027');

  // 4. Pay and Confirm Order
  await page.getByTestId('pay-button').click();
  await expect(page.getByTestId('order-placed')).toHaveText(/order placed!/i);
  await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
});
