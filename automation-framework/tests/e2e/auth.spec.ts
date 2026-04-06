import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import * as dotenv from 'dotenv';
dotenv.config();

// These tests run without saved auth state — they test the login flow itself and negative scenarios
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authentication Tests', () => {

  test('@smoke User logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
    await loginPage.verifyLoginSuccess();
  });

  test('@regression Login fails with wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.USER_EMAIL!, 'WrongPassword!');
    await loginPage.verifyLoginFailure();
  });

  test('@regression Login fails with unknown email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('unknown@notexist.com', process.env.USER_PASSWORD!);
    await loginPage.verifyLoginFailure();
  });

  test('@smoke User can log out successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginWithValidCredentials();
    await loginPage.logout();
    await expect(page).toHaveURL(/login/);
  });

  test('@regression Login page has correct title', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveTitle(/Automation Exercise/);
  });

  test('@regression Login fields are visible and interactive', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.loginEmailInput).toBeVisible();
    await expect(loginPage.loginPasswordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
