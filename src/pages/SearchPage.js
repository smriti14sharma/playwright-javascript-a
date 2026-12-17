export class SearchPage {
  constructor(page) {
    this.page = page;

    this.searchInput = page.locator('#search-query');
    this.searchButton = page.locator('#filters button.btn-secondary');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.searchInput.press('Enter');
  }
}