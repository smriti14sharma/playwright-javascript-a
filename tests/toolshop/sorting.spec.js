
import { test, expect } from '@playwright/test';
import { SortingPage } from '../../src/pages/SortingPage.js';

// Test 1: Sort products by Name A-Z
test('Sort products by Name A-Z', async ({ page }) => {
  const sortingPage = new SortingPage(page);

  await sortingPage.navigate();
  await expect(sortingPage.productCards.first()).toBeVisible();

  await sortingPage.sortProducts('name,asc');
  await expect(sortingPage.sortDropdown).toHaveValue('name,asc');

  await expect.poll(async () => {
    const names = await sortingPage.getProductNames();

    return names.every((name, index) =>
      index === 0 || names[index - 1].localeCompare(name) <= 0
    );
  }, { timeout: 15000 }).toBe(true);

  const productNames = await sortingPage.getProductNames();

  console.log('Products sorted A-Z:', productNames);
  expect(productNames.length).toBeGreaterThan(0);
});


// Test 2: Sort products by Name Z-A
test('Sort products by Name Z-A', async ({ page }) => {
  const sortingPage = new SortingPage(page);

  await sortingPage.navigate();
  await expect(sortingPage.productCards.first()).toBeVisible();

  await sortingPage.sortProducts('name,desc');
  await expect(sortingPage.sortDropdown).toHaveValue('name,desc');

  await expect.poll(async () => {
    const names = await sortingPage.getProductNames();

    return names.every((name, index) =>
      index === 0 || names[index - 1].localeCompare(name) >= 0
    );
  }, { timeout: 15000 }).toBe(true);

  const productNames = await sortingPage.getProductNames();

  console.log('Products sorted Z-A:', productNames);
  expect(productNames.length).toBeGreaterThan(0);
});


// Test 3: Sort products by Price Low to High
test('Sort products by Price Low to High', async ({ page }) => {
  const sortingPage = new SortingPage(page);

  await sortingPage.navigate();
  await expect(sortingPage.productCards.first()).toBeVisible();

  await sortingPage.sortProducts('price,asc');
  await expect(sortingPage.sortDropdown).toHaveValue('price,asc');

  await expect.poll(async () => {
    const prices = await sortingPage.getProductPrices();

    return prices.length > 0 &&
      prices.every((price, index) =>
        index === 0 || prices[index - 1] <= price
      );
  }, { timeout: 15000 }).toBe(true);

  const prices = await sortingPage.getProductPrices();

  console.log('Prices sorted Low to High:', prices);
  expect(prices.length).toBeGreaterThan(0);
});


// Test 4: Sort products by Price High to Low
test('Sort products by Price High to Low', async ({ page }) => {
  const sortingPage = new SortingPage(page);

  await sortingPage.navigate();
  await expect(sortingPage.productCards.first()).toBeVisible();

  await sortingPage.sortProducts('price,desc');
  await expect(sortingPage.sortDropdown).toHaveValue('price,desc');

  await expect.poll(async () => {
    const prices = await sortingPage.getProductPrices();

    return prices.length > 0 &&
      prices.every((price, index) =>
        index === 0 || prices[index - 1] >= price
      );
  }, { timeout: 15000 }).toBe(true);

  const prices = await sortingPage.getProductPrices();

  console.log('Prices sorted High to Low:', prices);
  expect(prices.length).toBeGreaterThan(0);
});


// Test 5: Sort products by CO2 Rating A-E
test('Sort products by CO2 Rating A-E', async ({ page }) => {
  const sortingPage = new SortingPage(page);

  await sortingPage.navigate();
  await sortingPage.searchProduct('Saw');

  await expect(sortingPage.productNames).toHaveCount(2);

  await expect(sortingPage.productNames).toContainText([
    'Wood Saw',
    'Circular Saw'
  ]);

  await sortingPage.sortProducts('co2_rating,asc');
  await expect(sortingPage.sortDropdown).toHaveValue('co2_rating,asc');

  await expect.poll(async () => {
    return await sortingPage.getProductCo2Ratings();
  }).toEqual(['B', 'D']);

  const ratings = await sortingPage.getProductCo2Ratings();

  console.log('CO2 Ratings sorted A-E:', ratings);
});


// Test 6: Sort products by CO2 Rating E-A
test('Sort products by CO2 Rating E-A', async ({ page }) => {
  const sortingPage = new SortingPage(page);

  await sortingPage.navigate();
  await sortingPage.searchProduct('Saw');

  await expect(sortingPage.productNames).toHaveCount(2);

  await expect(sortingPage.productNames).toContainText([
    'Wood Saw',
    'Circular Saw'
  ]);

  await sortingPage.sortProducts('co2_rating,desc');
  await expect(sortingPage.sortDropdown).toHaveValue('co2_rating,desc');

  await expect.poll(async () => {
    return await sortingPage.getProductCo2Ratings();
  }).toEqual(['D', 'B']);

  const ratings = await sortingPage.getProductCo2Ratings();

  console.log('CO2 Ratings sorted E-A:', ratings);
});
