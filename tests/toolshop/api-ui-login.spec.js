
import { test, expect } from '@playwright/test';
import { UserApi } from '../../src/api/userApi.js';
import { generateUser } from '../../src/utils/testData.js';
import { LoginPage } from '../../src/pages/Loginpage.js';

test('Register user through API and login through UI', async ({ request, page }) => {
  // Step 1: Generate unique user
  const userData = generateUser();

  // Step 2: Register user through API
  const userApi = new UserApi(request);
  const response = await userApi.registerUser(userData);

  // Step 3: Validate API registration
  expect(response.status()).toBe(201);

  const responseBody = await response.json();
  expect(responseBody.email).toBe(userData.email);
  expect(responseBody.id).toBeTruthy();

  console.log('API registration successful:', userData.email);

  // Step 4: Navigate to login page
  const loginPage = new LoginPage(page);
  await loginPage.navigate();

  // Step 5: Login using the registered credentials
  await loginPage.login(userData.email, userData.password);

  // Step 6: Verify successful login navigation
  await expect(page).not.toHaveURL(/auth\/login/);

  console.log('UI login successful:', userData.email);
});
