
import { test, expect } from '@playwright/test';
import { CartPage } from '../../src/pages/CartPage.js';

test('Add multiple products, update quantities and verify cart totals', async ({ page }) => {
  const cartPage = new CartPage(page);

  // Product 1: Combination Pliers
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await productCards.filter({ hasText: 'Combination Pliers' }).click();

  await page.getByTestId('add-to-cart').click();

  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Product 2: Bolt Cutters
  await page.goto('/');

  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();

  await expect(page.getByTestId('cart-quantity')).toHaveText('2');

  // Open cart
// Open cart
await cartPage.navigate();

// Wait until both products are displayed in the cart
await expect(cartPage.productTitles).toHaveCount(2, {
  timeout: 10000
});

const productTitles = await cartPage.getProductTitles();

  expect(productTitles).toContain('Combination Pliers');
  expect(productTitles).toContain('Bolt Cutters');
  expect(productTitles.length).toBe(2);

  // Get product prices
  const prices = await cartPage.getProductPrices();

  // Identify product positions in the cart
  const pliersIndex = productTitles.indexOf('Combination Pliers');
  const cuttersIndex = productTitles.indexOf('Bolt Cutters');

  // Update quantities
  await cartPage.updateQuantity(pliersIndex, 2);
  await cartPage.updateQuantity(cuttersIndex, 3);

  // Verify quantities
  await expect.poll(async () => {
    return await cartPage.getQuantities();
  }).toEqual(
    productTitles.map((_, index) => {
      if (index === pliersIndex) return 2;
      if (index === cuttersIndex) return 3;
      return 1;
    })
  );

  // Calculate expected line totals
  const expectedLineTotals = prices.map((price, index) => {
    const quantity = index === pliersIndex ? 2 : 3;
    return Number((price * quantity).toFixed(2));
  });

  // Verify individual line totals
  await expect.poll(async () => {
    return await cartPage.getLineTotals();
  }).toEqual(expectedLineTotals);

  // Calculate and verify grand total
  const expectedCartTotal = Number(
    expectedLineTotals.reduce((sum, total) => sum + total, 0).toFixed(2)
  );

  await expect.poll(async () => {
    return await cartPage.getCartTotal();
  }).toBe(expectedCartTotal);
});
