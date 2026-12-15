import { Page, APIRequestContext, expect } from '@playwright/test';

// ---------- 5.8.5 Ad pop-ups: layered handling ----------
export async function prepareSite(page: Page) {
  // 1) block ad requests — the ads never load
  await page.route(/(googlesyndication|doubleclick|adservice\.google|googleads|googletagservices|fundingchoicesmessages)/, route => route.abort());

  // 2) if a consent dialog still appears — close it automatically
  await page.addLocatorHandler(page.getByRole('button', { name: 'Consent' }), async btn => {
    await btn.click();
  });
}

// 3) if the full-screen ad changed the URL (#google_vignette) — open the page again
export async function removeVignette(page: Page) {
  if (page.url().includes('#google_vignette')) {
    await page.goto(page.url().replace('#google_vignette', ''));
  }
}

// ---------- Test data ----------
// 5.8.3: unique data — 'user' + Date.now(); tests do not depend on each other
export function newUser() {
  const id = Date.now();
  return {
    name: 'Elene Test',
    email: `en+${id}@example.com`,
    password: 'Test@1234',
    firstName: 'Elene',
    lastName: 'Test',
    address: 'Rustaveli Ave 1',
    country: 'United States',
    state: 'CA',
    city: 'Los Angeles',
    zipcode: '90001',
    mobile: '555123456',
  };
}
export type User = ReturnType<typeof newUser>;

// ---------- Preconditions through the site's public API (faster and more stable than UI) ----------
// API 11: POST /api/createAccount   ·   API 12: DELETE /api/deleteAccount
export async function createAccountViaApi(request: APIRequestContext, u: User) {
  const response = await request.post('/api/createAccount', {
    form: {
      name: u.name, email: u.email, password: u.password, title: 'Mrs',
      birth_date: '15', birth_month: '5', birth_year: '1995',
      firstname: u.firstName, lastname: u.lastName, company: '',
      address1: u.address, address2: '', country: u.country,
      zipcode: u.zipcode, state: u.state, city: u.city, mobile_number: u.mobile,
    },
  });
  const body = await response.json();
  expect(body.responseCode, `createAccount: ${body.message}`).toBe(201);
}

// Cleanup (5.8.4): test accounts are deleted so the public site stays clean
export async function deleteAccountViaApi(request: APIRequestContext, u: User) {
  await request.delete('/api/deleteAccount', { form: { email: u.email, password: u.password } });
}

// Shared step: log in through the UI
export async function login(page: Page, email: string, password: string) {
  await page.goto('/login');
  await page.getByTestId('login-email').fill(email);
  await page.getByTestId('login-password').fill(password);
  await page.getByTestId('login-button').click();
}
