import { test, expect } from '@playwright/test';
import { ProductApi } from '../../src/api/productApi.js';

test('A9-01 - Verify GET Products API returns HTTP 200', async ({ request }) => {
  const productApi = new ProductApi(request);

  const response = await productApi.getProducts();

  expect(response.status()).toBe(200);
});

test('A9-02 - Verify Products API response structure', async ({ request }) => {
  const productApi = new ProductApi(request);

  const response = await productApi.getProducts();
  const responseBody = await response.json();

  // Verify response is an object
  expect(responseBody).toBeInstanceOf(Object);

  // Verify pagination fields
  expect(responseBody).toHaveProperty('current_page');
  expect(responseBody).toHaveProperty('data');
  expect(responseBody).toHaveProperty('last_page');
  expect(responseBody).toHaveProperty('per_page');
  expect(responseBody).toHaveProperty('total');

  // Verify products data is an array
  expect(Array.isArray(responseBody.data)).toBe(true);
});

test('A9-03 - Verify product details in API response', async ({ request }) => {
  const productApi = new ProductApi(request);

  const response = await productApi.getProducts();
  const responseBody = await response.json();

  const product = responseBody.data[0];

  // Verify product fields
  expect(product).toHaveProperty('id');
  expect(product).toHaveProperty('name');
  expect(product).toHaveProperty('description');
  expect(product).toHaveProperty('price');
  expect(product).toHaveProperty('in_stock');

  // Verify product field values
  expect(typeof product.id).toBe('string');
  expect(typeof product.name).toBe('string');
  expect(typeof product.description).toBe('string');
  expect(typeof product.price).toBe('number');
  expect(typeof product.in_stock).toBe('boolean');
});

test('A9-04 - Verify Products API pagination details', async ({ request }) => {
  const productApi = new ProductApi(request);

  const response = await productApi.getProducts();
  const responseBody = await response.json();

  // Verify first page details
  expect(responseBody.current_page).toBe(1);
  expect(responseBody.per_page).toBe(9);
  expect(responseBody.from).toBe(1);
  expect(responseBody.to).toBe(9);

  // Verify pagination values
  expect(responseBody.last_page).toBeGreaterThan(1);
  expect(responseBody.total).toBeGreaterThan(0);

  // Verify number of products on first page
  expect(responseBody.data).toHaveLength(9);
});

