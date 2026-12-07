
import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { UserApi } from '../../src/api/userApi.js';
import { generateUser } from '../../src/utils/testData.js';
import { LoginPage } from '../../src/pages/Loginpage.js';

const authFile = 'playwright/.auth/toolshop-user.json';

test('Register and save authenticated Toolshop session', async ({ request, page }) => {
  // Generate a unique user
  const userData = generateUser();

  // Register user through API
  const userApi = new UserApi(request);
  const response = await userApi.registerUser(userData);

  expect([200, 201]).toContain(response.status());

  // Login through UI
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(userData.email, userData.password);

  // Verify successful login
  await expect(page).not.toHaveURL(/auth\/login/);

  // Create authentication directory
  await mkdir('playwright/.auth', { recursive: true });

  // Save browser authentication state
  await page.context().storageState({ path: authFile });

  console.log('Authenticated session saved successfully');
});
