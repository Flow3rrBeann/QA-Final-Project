import { test, expect } from '@playwright/test';
import { prepareSite, newUser } from './support';

// Qase: AE-1 · M1 Signup · Critical / High · Smoke
test.beforeEach(async ({ page }) => {
  await prepareSite(page);
  await page.goto('/');
});

test('AE-1 Signup with valid data creates an account and logs the user in', async ({ page }) => {
  const user = newUser();

  // 1. open Signup / Login
  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

  // 2. name + email → Signup
  await page.getByTestId('signup-name').fill(user.name);
  await page.getByTestId('signup-email').fill(user.email);
  await page.getByTestId('signup-button').click();
  await expect(page.getByText('Enter Account Information')).toBeVisible();
  await expect(page.getByTestId('name')).toHaveValue(user.name);
  await expect(page.getByTestId('email')).toHaveValue(user.email);

  // 3. required fields
  await page.getByLabel('Mrs.').check();
  await page.getByTestId('password').fill(user.password);
  await page.getByTestId('days').selectOption('15');
  await page.getByTestId('months').selectOption({ label: 'May' });
  await page.getByTestId('years').selectOption('1995');
  await page.getByTestId('first_name').fill(user.firstName);
  await page.getByTestId('last_name').fill(user.lastName);
  await page.getByTestId('address').fill(user.address);
  await page.getByTestId('country').selectOption({ label: user.country });
  await page.getByTestId('state').fill(user.state);
  await page.getByTestId('city').fill(user.city);
  await page.getByTestId('zipcode').fill(user.zipcode);
  await page.getByTestId('mobile_number').fill(user.mobile);

  // 4. Create Account
  await page.getByTestId('create-account').click();
  await expect(page.getByTestId('account-created')).toHaveText(/account created!/i);

  // 5. Continue → logged in
  await page.getByTestId('continue-button').click();
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

  // 6. cleanup — Delete Account
  await page.getByRole('link', { name: 'Delete Account' }).click();
  await expect(page.getByTestId('account-deleted')).toHaveText(/account deleted!/i);
});
