const { test, expect } = require('@playwright/test');
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
  });

  test('Valid login', async ({ page }) => {
    await loginPage.login('mahesh+orukayak@getcarnera.com', 'B2btail@2026');
    await expect(page).toHaveURL(/dashboard/);
  });

  test('Invalid login', async () => {
    await loginPage.login('wmahesh+orukayak@getcarnera.com', 'B2btail3412');
    await expect(loginPage.errorMessage).toBeVisible();
  });
