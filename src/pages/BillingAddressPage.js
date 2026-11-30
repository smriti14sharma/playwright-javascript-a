
import { expect } from '@playwright/test';

export class BillingAddressPage {
  constructor(page) {
    this.page = page;

    // Billing address fields
    this.countryDropdown = page.getByTestId('country');
    this.postalCodeInput = page.getByTestId('postal_code');
    this.houseNumberInput = page.getByTestId('house_number');
    this.streetInput = page.getByTestId('street');
    this.cityInput = page.getByTestId('city');
    this.stateInput = page.getByTestId('state');

    // Continue to payment
    this.proceedButton = page.getByTestId('proceed-3');
  }

  async fillAddress(address) {
    await this.countryDropdown.selectOption(address.country);
    await this.postalCodeInput.fill(address.postalCode);
    await this.houseNumberInput.fill(address.houseNumber);

    // Verify automatically populated address
    await expect(this.streetInput).toHaveValue('Enos Centers', {
      timeout: 15000
    });

    await expect(this.cityInput).toHaveValue('Gutkowskistad', {
      timeout: 15000
    });

    await expect(this.stateInput).toHaveValue('Mississippi', {
      timeout: 15000
    });
  }

  async proceedToPayment() {
    await this.proceedButton.click();
  }
}
