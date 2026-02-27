class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.locator('input[id="email"]');
    this.passwordInput = page.locator('input[id="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('[data-slot="field-error"]'); // adjust if needed
  }

  // Actions
 async goToLoginPage() {
  await this.page.goto('/');
}

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

export { LoginPage };

