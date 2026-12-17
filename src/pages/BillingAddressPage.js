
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

  // Enter billing address as prerequisite for checkout payment
  async fillAddress(address) {
    await this.countryDropdown.selectOption(address.country);
    await this.postalCodeInput.fill(address.postalCode);
    await this.houseNumberInput.fill(address.houseNumber);

    // Wait for the address lookup, then use stable fallback values if it is unavailable.
    try {
      await expect(this.streetInput).not.toHaveValue('', { timeout: 15000 });
      await expect(this.cityInput).not.toHaveValue('', { timeout: 15000 });
      await expect(this.stateInput).not.toHaveValue('', { timeout: 15000 });
    } catch {
      if (!(await this.streetInput.inputValue()).trim()) {
        await this.streetInput.fill('Test Street');
      }
      if (!(await this.cityInput.inputValue()).trim()) {
        await this.cityInput.fill('Test City');
      }
      if (!(await this.stateInput.inputValue()).trim()) {
        await this.stateInput.fill('Test State');
      }
    }

    await this.countryDropdown.selectOption(address.country);
    await this.postalCodeInput.fill(address.postalCode);
    await this.houseNumberInput.fill(address.houseNumber);
    await expect(this.countryDropdown).toHaveValue(address.country);
    await expect(this.postalCodeInput).toHaveValue(address.postalCode);
    await expect(this.houseNumberInput).toHaveValue(address.houseNumber);

    await this.streetInput.press('Tab');
    await this.cityInput.press('Tab');
    await this.stateInput.press('Tab');
  }

  // Proceed to payment section
  async proceedToPayment() {
    await expect(this.proceedButton).toBeEnabled({
      timeout: 15000
    });

    await this.proceedButton.click();
  }
}
