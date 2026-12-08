export class ProductApi {
  constructor(request) {
    this.request = request;
    this.baseURL = process.env.API_BASE_URL;
  }

  // Get products through the API
  async getProducts() {
    return await this.request.get(
      `${this.baseURL}/products`
    );
  }
}