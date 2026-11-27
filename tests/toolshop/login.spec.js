
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/Loginpage.js';

test('Toolshop login page should load successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();

  await expect(page).toHaveURL(/auth\/login/);
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});
