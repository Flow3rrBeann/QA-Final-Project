import { test, expect } from '@playwright/test';
import { prepareSite, newUser, createAccountViaApi, deleteAccountViaApi, login } from './support';

// Qase: AE-4 · M1 Login · Major / High · Negative
const user = newUser();

test.beforeEach(async ({ page, request }) => {
  await prepareSite(page);
  await createAccountViaApi(request, user);   // precondition: a registered account with a known password
});

test.afterEach(async ({ request }) => {
  await deleteAccountViaApi(request, user);   // cleanup
});

test('AE-4 Login with a wrong password shows an error and does not log in', async ({ page }) => {
  // 1. Signup / Login page
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();

  // 2–3. existing email + wrong password → Login
  await login(page, user.email, 'Wrong@999');
  await expect(page.getByTestId('login-password')).toHaveAttribute('type', 'password');   // password is hidden

  // expected result
  await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
  await expect(page.getByText('Logged in as')).toHaveCount(0);
});
