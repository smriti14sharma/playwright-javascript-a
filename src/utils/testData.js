export function generateUser() {
  const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    first_name: 'Playwright',
    last_name: 'Tester',
    email: `playwright${uniqueId}@example.com`,
    password: 'TestUser@12345',
  };
}