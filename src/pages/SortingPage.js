
export class SortingPage {
  constructor(page) {
    this.page = page;

    // Sorting dropdown
    this.sortDropdown = page.getByTestId('sort');

    // Search locators
    this.searchInput = page.locator('#search-query');
    this.searchButton = page.locator('#filters button.btn-secondary');

    // Product locators
    this.productCards = page.locator('a.card[data-test^="product-"]');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');

    // CO2 rating locator
    this.co2RatingBadges = page.getByTestId('co2-rating-badge');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async sortProducts(sortValue) {
    await this.sortDropdown.selectOption(sortValue);
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.searchInput.press('Enter');
  }

  async getProductNames() {
    return (await this.productNames.allTextContents())
      .map(name => name.trim());
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();

    return prices.map(price =>
      Number(price.replace(/[^0-9.]/g, ''))
    );
  }

  async getProductCo2Ratings() {
    const ratings = await this.co2RatingBadges
      .locator('.active')
      .allTextContents();

    return ratings.map(rating => rating.trim());
  }
}
