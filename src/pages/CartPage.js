
export class CartPage {
  constructor(page) {
    this.page = page;

    // Cart product details
    this.productTitles = page.getByTestId('product-title');
    this.quantityInputs = page.getByTestId('product-quantity');
    this.productPrices = page.getByTestId('product-price');

    // Individual product line totals
    this.lineTotals = page.getByTestId('line-price');

    // Overall cart total (footer)
    this.cartTotal = page.locator('tfoot').getByTestId('cart-total');

    // Cart navigation
    this.proceedToCheckoutButton = page.getByTestId('proceed-1');
    this.proceedToBillingButton = page.getByTestId('proceed-3');

    // Payment
    this.paymentMethod = page.getByTestId('payment-method');
    this.finishButton = page.getByTestId('finish');

    // Sign-in checkout step
    this.proceedAfterLoginButton = page.getByTestId('proceed-2');
  }

  async navigate() {
    await this.page.goto('/checkout');
  }

  async getProductTitles() {
    return (await this.productTitles.allTextContents())
      .map(title => title.trim());
  }

  async getQuantities() {
    const values = await this.quantityInputs.evaluateAll(
      inputs => inputs.map(input => input.value)
    );

    return values.map(Number);
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();

    return prices.map(price =>
      Number(price.replace(/[^0-9.]/g, ''))
    );
  }

  async getLineTotals() {
    const totals = await this.lineTotals.allTextContents();

    return totals.map(total =>
      Number(total.replace(/[^0-9.]/g, ''))
    );
  }

  async getCartTotal() {
    const total = await this.cartTotal.innerText();

    return Number(total.replace(/[^0-9.]/g, ''));
  }

  async updateQuantity(index, quantity) {
    const quantityInput = this.quantityInputs.nth(index);

    await quantityInput.fill(String(quantity));
    await quantityInput.press('Tab');
  }

    async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
    }

    async proceedToBilling() {
    await this.proceedToBillingButton.click();
    }

    async selectPaymentMethod(method) {
    await this.paymentMethod.selectOption(method);
    }

    async finishCheckout() {
    await this.finishButton.click();
    }

    async proceedAfterLogin() {
    await this.proceedAfterLoginButton.click();
    }
}
