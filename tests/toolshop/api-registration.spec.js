
import { test, expect } from '@playwright/test';
import { UserApi } from '../../src/api/userApi.js';
import { generateUser } from '../../src/utils/testData.js';

test('Register a new Toolshop user through API', async ({ request }) => {
  // Generate unique user data
  const userData = generateUser();

  // Create API helper
  const userApi = new UserApi(request);

  // Send registration request
  const response = await userApi.registerUser(userData);

  // Validate HTTP status
  expect(response.status()).toBe(201);

  // Read response body
  const responseBody = await response.json();

  // Validate registered user details
  expect(responseBody.email).toBe(userData.email);
  expect(responseBody.first_name).toBe(userData.first_name);
  expect(responseBody.last_name).toBe(userData.last_name);

  // Validate user ID
  expect(responseBody.id).toBeTruthy();

  console.log('Registered user:', userData.email);
});
