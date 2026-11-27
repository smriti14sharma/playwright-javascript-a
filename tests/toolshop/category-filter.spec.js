
import { test, expect } from '@playwright/test';
import { CategoryPage } from '../../src/pages/CategoryPage.js';

test('Filter products by category', async ({ page }) => {
  const categoryPage = new CategoryPage(page);

  // Navigate to the application
  await categoryPage.navigate();

  // Verify category checkbox is visible
  await expect(categoryPage.categoryCheckboxes.first()).toBeVisible();

  // Select category
  const selectedCategory = await categoryPage.selectCategory();

  console.log('Selected category:', selectedCategory);

  // Verify category checkbox is selected
  await expect(categoryPage.categoryCheckboxes.first()).toBeChecked();

  // Get displayed product count
  const productCount = await categoryPage.productCards.count();

  // Get product names
  const productNames = (
    await categoryPage.productNames.allTextContents()
  ).map(name => name.trim());

  // Verify products are displayed
  expect(productCount).toBeGreaterThan(0);

  // Verify expected products are displayed
  expect(productNames).toEqual(
    expect.arrayContaining([
      'Combination Pliers',
      'Pliers',
      'Bolt Cutters'
    ])
  );

  // Verify no-products message is not displayed
  const noProductsVisible =
    await categoryPage.noProductsMessage.isVisible();

  expect(noProductsVisible).toBe(false);

  console.log('Products found:', productNames);
  console.log('Products displayed:', productCount);
  console.log('No products message:', noProductsVisible);
});
