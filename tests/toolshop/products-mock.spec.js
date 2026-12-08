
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


test('A10-02 - Verify frontend displays mocked products', async ({ page }) => {

  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        current_page: 1,
        data: [
          {
            id: 'mock-product-001',
            name: 'Mock Hammer',
            description: 'Test hammer for API mocking',
            price: 19.99,
            is_location_offer: false,
            is_rental: false,
            co2_rating: 'A',
            in_stock: true,
            is_eco_friendly: true,
            product_image: {
              id: 'mock-image-001',
              by_name: 'Test',
              by_url: '',
              source_name: 'Test',
              source_url: '',
              file_name: 'hammer.avif',
              title: 'Mock Hammer'
            },
            category: {
              id: 'mock-category-001',
              name: 'Hammer',
              slug: 'hammer'
            },
            brand: {
              id: 'mock-brand-001',
              name: 'Mock Tools'
            }
          },
          {
            id: 'mock-product-002',
            name: 'Mock Screwdriver',
            description: 'Test screwdriver for API mocking',
            price: 9.99,
            is_location_offer: false,
            is_rental: false,
            co2_rating: 'B',
            in_stock: true,
            is_eco_friendly: false,
            product_image: {
              id: 'mock-image-002',
              by_name: 'Test',
              by_url: '',
              source_name: 'Test',
              source_url: '',
              file_name: 'screwdriver.avif',
              title: 'Mock Screwdriver'
            },
            category: {
              id: 'mock-category-002',
              name: 'Screwdriver',
              slug: 'screwdriver'
            },
            brand: {
              id: 'mock-brand-002',
              name: 'Mock Tools'
            }
          }
        ],
        last_page: 1,
        per_page: 9,
        total: 2,
        from: 1,
        to: 2
      })
    });
  });

  await page.goto('/');

  const products = page.locator('.card');

  await expect(products).toHaveCount(2);

  await expect(page.locator('[data-test="product-name"]'))
    .toContainText(['Mock Hammer', 'Mock Screwdriver']);
});


test('A10-03 - Verify frontend behavior when Products API returns HTTP 500', async ({ page }) => {

  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Internal Server Error'
      })
    });
  });

  await page.goto('/');

  // Inspect the frontend after the API error
  await expect(page.locator('.card')).toHaveCount(0);

});
