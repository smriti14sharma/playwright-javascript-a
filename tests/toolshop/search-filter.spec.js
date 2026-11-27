import { test, expect } from '@playwright/test';
import { SearchPage } from '../../src/pages/SearchPage.js';

test('Search products by name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.navigate();
  await searchPage.searchProduct('Pliers');

  const products = page.locator('.card');

  await expect(products).toHaveCount(4);

  for (let i = 0; i < await products.count(); i++) {
    await expect(products.nth(i)).toContainText(/pliers/i);
  }
});