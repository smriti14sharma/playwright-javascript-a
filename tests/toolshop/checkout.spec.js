
import { test, expect } from '@playwright/test';
import { CartPage } from '../../src/pages/CartPage.js';
import { BillingAddressPage } from '../../src/pages/BillingAddressPage.js';

test('Complete checkout using Cash on Delivery', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);

  // Step 1: Add Combination Pliers
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await productCards.filter({ hasText: 'Combination Pliers' }).click();
  await page.getByTestId('add-to-cart').click();

  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Add Bolt Cutters
  await page.goto('/');

  await productCards.filter({ hasText: 'Bolt Cutters' }).click();
  await page.getByTestId('add-to-cart').click();

  await expect(page.getByTestId('cart-quantity')).toHaveText('2');

  // Step 3: Open cart
  await cartPage.navigate();
  await expect(cartPage.productTitles).toHaveCount(2);

  // Step 4: Proceed from Cart to Sign In step
  await cartPage.proceedToCheckout();

  // Step 5: Verify already logged-in message
  await expect(
    page.locator('p').filter({
      hasText: /you are already logged in/i
    })
  ).toBeVisible();

  // Step 6: Proceed to Billing Address
  await cartPage.proceedAfterLogin();

  // Step 7: Verify Billing Address page
  await expect(
    page.getByRole('heading', { name: 'Billing Address' })
  ).toBeVisible();

  // Step 8: Enter billing address details
  await billingPage.fillAddress({
    country: 'IN',
    postalCode: '160017',
    houseNumber: '42',
  });

  // Step 9: Verify automatically populated address
  await expect(billingPage.streetInput).toHaveValue(
    'Enos Centers',
    { timeout: 15000 }
  );

  await expect(billingPage.cityInput).toHaveValue(
    'Gutkowskistad',
    { timeout: 15000 }
  );

  await expect(billingPage.stateInput).toHaveValue(
    'Mississippi',
    { timeout: 15000 }
  );

  // Step 10: Proceed to payment
  await billingPage.proceedToPayment();

  // Step 11: Select Cash on Delivery
  await cartPage.selectPaymentMethod('cash-on-delivery');

  // Step 12: Click Check Payment
  await page.getByRole('button', { name: 'Check Payment' }).click();

  // Step 13: Verify successful payment
  await expect(
    page.getByTestId('payment-success-message')
  ).toHaveText('Payment was successful');

  // Step 14: Confirm order
  await cartPage.finishCheckout();
});
