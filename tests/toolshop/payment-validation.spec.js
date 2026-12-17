
import { test, expect } from '@playwright/test';
import { CartPage } from '../../src/pages/CartPage.js';
import { BillingAddressPage } from '../../src/pages/BillingAddressPage.js';
import { PaymentPage } from '../../src/pages/PaymentPage.js';


// A7-01 - Verify payment response for invalid Credit Card Number
test('A7-01 - Verify payment response for invalid Credit Card Number', async ({ page }) => {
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

  // Step 3: Enter billing address details
  await billingPage.fillAddress({
  country: 'IN',
  postalCode: '160017',
  houseNumber: '42'
});

  // Diagnostic logs: check whether address lookup populated the fields
  await page.waitForTimeout(2000);

  console.log('A7-04 Street:', await billingPage.streetInput.inputValue());
  console.log('A7-04 City:', await billingPage.cityInput.inputValue());
  console.log('A7-04 State:', await billingPage.stateInput.inputValue());
  console.log('A7-04 Proceed enabled:', await billingPage.proceedButton.isEnabled());

  // Fill address fields manually for the test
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
  await expect(page.getByTestId('payment-success-message')).toHaveText(
    'Payment was successful'
  );
});



// A7-02 - Verify validation for missing card number
test('A7-02 - Verify validation for missing card number', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Open Toolshop and add Bolt Cutters
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await productCards.filter({ hasText: 'Bolt Cutters' }).click();
  await page.getByTestId('add-to-cart').click();

  // Verify product is added to cart
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to checkout
  await cartPage.navigate();

  await expect(cartPage.productTitles).toHaveCount(1);

  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter details to trigger automatic address lookup
  await billingPage.fillAddress({
  country: 'IN',
  postalCode: '160017',
  houseNumber: '42'
});

  // Step 4: Proceed once the billing form is ready
  await billingPage.proceedToPayment();

  // Step 6: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 7: Fill all card details except card number
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 8: Submit payment
  await paymentPage.checkPayment();

  // Step 9: Verify the observed application response
  await expect(page.getByText('Unknown error')).toBeVisible({
    timeout: 10000
  });
});


// A7-03 - Verify validation for missing expiration date
test('A7-03 - Verify validation for missing expiration date', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Open Toolshop and add Bolt Cutters
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await productCards.filter({ hasText: 'Bolt Cutters' }).click();
  await page.getByTestId('add-to-cart').click();

  // Verify product is added to cart
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to checkout
  await cartPage.navigate();

  await expect(cartPage.productTitles).toHaveCount(1);

  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter billing address as prerequisite
await billingPage.fillAddress({
  country: 'IN',
  postalCode: '160017',
  houseNumber: '42'
});

// Step 4: Proceed to payment
await billingPage.proceedToPayment();

  // Step 5: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 6: Fill all card details except expiration date
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 7: Submit payment
  await paymentPage.checkPayment();

  // Step 8: Verify the observed application response
  await expect(page.getByText('Unknown error')).toBeVisible({
    timeout: 10000
  });
});



// A7-04 - Verify validation for missing CVV
test('A7-04 - Verify validation for missing CVV', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Open Toolshop and add Bolt Cutters
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await productCards.filter({ hasText: 'Bolt Cutters' }).click();
  await page.getByTestId('add-to-cart').click();

  // Verify product is added to cart
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to checkout
  await cartPage.navigate();

  await expect(cartPage.productTitles).toHaveCount(1);

  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter billing address as prerequisite
await billingPage.fillAddress({
  country: 'IN',
  postalCode: '160017',
  houseNumber: '42'
});

// Step 4: Proceed to payment
await billingPage.proceedToPayment();

  // Step 5: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 6: Fill all card details except CVV
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 7: Submit payment
  await paymentPage.checkPayment();

  // Step 8: Verify the observed application response
  await expect(page.getByText('Unknown error')).toBeVisible({
    timeout: 10000
  });
});



// A7-05 - Verify validation for missing cardholder name
test('A7-05 - Verify validation for missing cardholder name', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Open Toolshop and add Bolt Cutters
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await productCards.filter({ hasText: 'Bolt Cutters' }).click();
  await page.getByTestId('add-to-cart').click();

  // Verify product is added to cart
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to checkout
  await cartPage.navigate();

  await expect(cartPage.productTitles).toHaveCount(1);

  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter details to trigger automatic address lookup
await billingPage.fillAddress({
  country: 'IN',
  postalCode: '160017',
  houseNumber: '42'
});

// Step 4: Wait for automatically populated address fields
await expect(billingPage.streetInput).toHaveValue('Enos Centers', {
  timeout: 15000
});

await expect(billingPage.cityInput).toHaveValue('Gutkowskistad', {
  timeout: 15000
});

await expect(billingPage.stateInput).toHaveValue('Mississippi', {
  timeout: 15000
});

// Step 5: Verify billing form is ready
await expect(billingPage.proceedButton).toBeEnabled({
  timeout: 10000
});

await billingPage.proceedToPayment();

  // Step 6: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 7: Fill all card details except cardholder name
  await paymentPage.creditCardNumberInput.fill('1234-5678-9012-3456');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('123');

  // Step 8: Submit payment and inspect the application response
  await paymentPage.checkPayment();

  await expect(page.getByText('Unknown error')).toBeVisible({
    timeout: 10000
  });
});





// A7-06 - Verify payment with Cash on Delivery
test('A7-06 - Verify payment with Cash on Delivery', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Open Toolshop and add Bolt Cutters
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');

  await productCards.filter({ hasText: 'Bolt Cutters' }).click();
  await page.getByTestId('add-to-cart').click();

  // Verify product is added to cart
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to checkout
  await cartPage.navigate();

  await expect(cartPage.productTitles).toHaveCount(1);

  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter details to trigger automatic address lookup
  await billingPage.fillAddress({
  country: 'IN',
  postalCode: '160017',
  houseNumber: '42'
});

  // Step 4: Allow address lookup to complete
  await expect(billingPage.streetInput).not.toHaveValue('');
  await expect(billingPage.cityInput).not.toHaveValue('');
  await expect(billingPage.stateInput).not.toHaveValue('');

  // Verify required billing fields
  await expect(billingPage.countryDropdown).toHaveValue('IN');
  await expect(billingPage.postalCodeInput).toHaveValue('160017');
  await expect(billingPage.houseNumberInput).toHaveValue('42');

  // Step 5: Proceed to payment
  await expect(billingPage.proceedButton).toBeEnabled();
  await billingPage.proceedToPayment();

  // Step 6: Select Cash on Delivery
  await paymentPage.selectPaymentMethod('cash-on-delivery');
  await expect(paymentPage.paymentMethod).toHaveValue('cash-on-delivery');
  await expect(paymentPage.checkPaymentButton).toBeEnabled({
    timeout: 15000
  });

  // Step 7: Submit payment
  await paymentPage.checkPayment();

  // Step 8: Verify successful payment
  await expect(page.getByTestId('payment-success-message')).toHaveText(
    'Payment was successful'
  );
});





// A7-07 - Verify payment with valid Credit Card details
test('A7-07 - Verify payment with valid Credit Card details', async ({ page }) => {
  const cartPage = new CartPage(page);
  const billingPage = new BillingAddressPage(page);
  const paymentPage = new PaymentPage(page);

  // Step 1: Open Toolshop and add Bolt Cutters
  await page.goto('/');

  const productCards = page.locator('a.card[data-test^="product-"]');
  await productCards.filter({ hasText: 'Bolt Cutters' }).click();
  await page.getByTestId('add-to-cart').click();

  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // Step 2: Navigate to checkout
  await cartPage.navigate();
  await expect(cartPage.productTitles).toHaveCount(1);

  await cartPage.proceedToCheckout();
  await cartPage.proceedAfterLogin();

  // Step 3: Enter billing address as prerequisite
await billingPage.fillAddress({
  country: 'IN',
  postalCode: '160017',
  houseNumber: '42'
});

// Step 4: Proceed to payment
await billingPage.proceedToPayment();

  // Step 5: Select Credit Card payment
  await paymentPage.selectPaymentMethod('credit-card');

  // Step 6: Enter valid card details
  await paymentPage.creditCardNumberInput.fill('4111-1111-1111-1111');
  await paymentPage.expirationDateInput.fill('12/2028');
  await paymentPage.cvvInput.fill('123');
  await paymentPage.cardHolderNameInput.fill('Test User');

  // Step 7: Submit payment
  await paymentPage.checkPayment();

  // Step 8: Verify successful payment
  await expect(page.getByTestId('payment-success-message')).toHaveText(
    'Payment was successful'
  );
});

