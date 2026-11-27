
export class CategoryPage {
  constructor(page) {
    this.page = page;

    this.categoryCheckboxes = page.locator(
      'input[name="category_id"]'
    );

    this.productCards = page.locator(
      'a.card[data-test^="product-"]'
    );

    this.productNames = page.getByTestId('product-name');

    this.noProductsMessage = page.getByText(
      'There are no products found',
      { exact: true }
    );
  }

  async navigate() {
    await this.page.goto('/');
  }

  async selectCategory() {
    const checkbox = this.categoryCheckboxes.first();

    const categoryName = await checkbox.locator('xpath=..').innerText();

    await checkbox.check();

    return categoryName.trim();
  }
}
