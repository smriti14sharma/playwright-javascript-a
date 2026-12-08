import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/Loginpage.js';
import { UserApi } from '../../src/api/userApi.js';
import { generateUser } from '../../src/utils/testData.js';

// Start login tests without an existing authenticated session
test.use({
  storageState: {
    cookies: [],
    origins: [],
  },
});

let userData;

test.beforeEach(async ({ request }) => {
  // Generate a unique user for each test
  userData = generateUser();

  // Register the user through API
  const userApi = new UserApi(request);
  const response = await userApi.registerUser(userData);

  expect([200, 201]).toContain(response.status());
});

test('A8-01 - Verify login with valid email and password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();

  await loginPage.login(userData.email, userData.password);

  // Verify successful login
  await expect(page).not.toHaveURL(/auth\/login/);
});

test('A8-02 - Verify login with incorrect password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();

  await loginPage.login(userData.email, 'WrongPassword@123');

  // Verify login is rejected
  await expect(page).toHaveURL(/auth\/login/);
});

test('A8-03 - Verify login with empty email and password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();

  await loginPage.login('', '');

  // Verify user remains on the login page
  await expect(page).toHaveURL(/auth\/login/);
});

test('A8-04 - Verify login with invalid email format', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();

  await loginPage.login('invalid-email', userData.password);

  // Verify user remains on the login page
  await expect(page).toHaveURL(/auth\/login/);
});