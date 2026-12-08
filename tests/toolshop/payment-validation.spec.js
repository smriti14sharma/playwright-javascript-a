
import { test, expect } from '@playwright/test';
import { CartPage } from '../../src/pages/CartPage.js';
import { BillingAddressPage } from '../../src/pages/BillingAddressPage.js';
import { PaymentPage } from '../../src/pages/PaymentPage.js';

// A7-01: Verify Credit Card payment form opens
test('A7-01 - Verify Credit Card payment form opens', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Verify Credit Card fields are visible
  await expect(paymentPage.creditCardNumberInput).toBeVisible();
  await expect(paymentPage.expirationDateInput).toBeVisible();
  await expect(paymentPage.cvvInput).toBeVisible();
  await expect(paymentPage.cardHolderNameInput).toBeVisible();

  // Step 6: Verify Check Payment button
  await expect(paymentPage.checkPaymentButton).toBeVisible();
});

// A7-02: Verify error when all Credit Card fields are empty
test('A7-02 - Verify error when all Credit Card fields are empty', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Leave all Credit Card fields empty and submit
  await paymentPage.checkPayment();

  // Step 6: Verify the displayed error message
  await expect(paymentPage.paymentErrorMessage).toHaveText('Unknown error');
});



test('A7-03 - Verify error when Credit Card Number is empty', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Leave Credit Card Number empty
  // Fill the remaining three fields
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 6: Click Check Payment
  await paymentPage.checkPayment();

  // Step 7: Verify error message
  await expect(paymentPage.paymentErrorMessage).toHaveText('Unknown error');
});



test('A7-04 - Verify payment response for invalid Credit Card Number', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Enter invalid card number and other card details
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 6: Submit payment
  await paymentPage.checkPayment();

  // Step 7: Verify observed frontend response
  await expect(page.getByTestId('payment-success-message'))
    .toHaveText('Payment was successful');
});



test('A7-05 - Verify error when Card Holder Name is empty', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Fill three fields and leave Card Holder Name empty
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('123');

  // Step 6: Submit payment
  await paymentPage.checkPayment();

  // Step 7: Verify error message
  await expect(paymentPage.paymentErrorMessage).toHaveText('Unknown error');
});



test('A7-06 - Verify error when Expiration Date is empty', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Fill all fields except Expiration Date
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 6: Submit payment
  await paymentPage.checkPayment();

  // Step 7: Verify error message
  await expect(paymentPage.paymentErrorMessage).toHaveText('Unknown error');
});



test('A7-07 - Verify expired Credit Card validation', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Enter expired card details
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('01/2020');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 6: Verify expiration date validation
  await expect(paymentPage.expirationDateError).toBeVisible();
  await expect(paymentPage.expirationDateError)
    .toHaveText('Expiration date must be in the future.');

  // Step 7: Verify Check Payment button is disabled
  await expect(paymentPage.checkPaymentButton).toBeDisabled();
});



test('A7-08 - Verify error when CVV is empty', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Fill all fields except CVV
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 6: Submit payment
  await paymentPage.checkPayment();

  // Step 7: Verify error message
  await expect(paymentPage.paymentErrorMessage).toHaveText('Unknown error');
});



test('A7-09 - Verify validation for invalid CVV', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Enter invalid CVV (two digits)
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('12');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 6: Verify CVV validation message
  await expect(paymentPage.cvvError).toBeVisible();
  await expect(paymentPage.cvvError)
    .toHaveText('CVV must be 3 or 4 digits.');

  // Step 7: Verify Check Payment button is disabled
  await expect(paymentPage.checkPaymentButton).toBeDisabled();
});



test('A7-10 - Verify successful Credit Card payment and order confirmation', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Add a product to the cart
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();

  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to Billing Address
  await cartPage.navigate();
  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter valid billing address
  await billingPage.countryDropdown.selectOption('IN');
  await billingPage.postalCodeInput.fill('160017');
  await billingPage.houseNumberInput.fill('42');
  await billingPage.streetInput.fill('Test Street');
  await billingPage.cityInput.fill('Test City');
  await billingPage.stateInput.fill('Test State');

  await billingPage.proceedToPayment();

  // Step 4: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 5: Enter valid card details
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 6: Submit payment
  await paymentPage.checkPayment();

  // Step 7: Verify payment success message
  await expect(paymentPage.paymentSuccessMessage)
    .toHaveText('Payment was successful');

  // Step 8: Verify Confirm button
  await expect(paymentPage.checkPaymentButton).toHaveText('Confirm');
  await expect(paymentPage.checkPaymentButton).toBeEnabled();

  // Step 9: Confirm the order
  await paymentPage.confirmPayment();

  // Step 10: Verify order confirmation
  await expect(paymentPage.orderConfirmation).toBeVisible();
  await expect(paymentPage.orderConfirmation)
    .toContainText('Thanks for your order! Your invoice number is');
});
