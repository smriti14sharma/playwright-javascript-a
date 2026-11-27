
export class LoginPage {
  constructor(page) {
    this.page = page;

    // Login page locators
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  // Navigate to login page
  async navigate() {
    await this.page.goto('/auth/login');
  }

  // Perform login
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
