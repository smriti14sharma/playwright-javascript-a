
export class PaymentPage {
  constructor(page) {
    this.page = page;

    // Payment method
    this.paymentMethod = page.getByTestId('payment-method');

    // Credit Card fields
    this.creditCardNumberInput = page.getByTestId('credit_card_number');
    this.expirationDateInput = page.getByTestId('expiration_date');
    this.cvvInput = page.getByTestId('cvv');
    this.cardHolderNameInput = page.getByTestId('card_holder_name');
    this.expirationDateError = page.getByText('Expiration date must be in the future.');
    this.cvvError = page.getByText('CVV must be 3 or 4 digits.');
    this.paymentSuccessMessage = page.getByTestId('payment-success-message');
    this.orderConfirmation = page.locator('#order-confirmation');

    // Payment button
    this.checkPaymentButton = page.getByTestId('finish');

    // Payment error message
    this.paymentErrorMessage = page.getByTestId('payment-error-message');
  }

  async selectPaymentMethod(method) {
    await this.paymentMethod.selectOption(method);
  }

  async fillCreditCardDetails(cardDetails) {
    await this.creditCardNumberInput.fill(cardDetails.cardNumber);
    await this.expirationDateInput.fill(cardDetails.expirationDate);
    await this.cvvInput.fill(cardDetails.cvv);
    await this.cardHolderNameInput.fill(cardDetails.cardHolderName);
  }

  async checkPayment() {
    await this.checkPaymentButton.click();
  }

  async confirmPayment() {
    await this.checkPaymentButton.click();
  }
}
