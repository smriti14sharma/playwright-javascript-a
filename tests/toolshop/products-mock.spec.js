
import { test, expect } from '@playwright/test';

test('A10-01 - Verify empty product state when API returns no products', async ({ page }) => {

  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        current_page: 1,
        data: [],
        last_page: 1,
        per_page: 9,
        total: 0,
        from: null,
        to: null
      })
    });
  });

  await page.goto('/');

  await expect(page.locator('.card')).toHaveCount(0);
});
