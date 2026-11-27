import { test, expect } from '@playwright/test';

test.use({
  storageState: 'playwright/.auth/toolshop-user.json',
});

test('Check whether the saved session is authenticated', async ({ page }) => {
  await page.goto('/');

  // Verify that the authentication token is restored
  const authToken = await page.evaluate(() => {
    return localStorage.getItem('auth-token');
  });

  expect(authToken).toBeTruthy();

  console.log('Authentication token successfully restored.');
  console.log('Saved session is available.');
});