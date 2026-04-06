import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) { super(page); }

  get loginEmailInput()    { return this.page.locator('[data-qa="login-email"]'); }
  get loginPasswordInput() { return this.page.locator('[data-qa="login-password"]'); }
  get loginButton()        { return this.page.locator('[data-qa="login-button"]'); }
  get loginError()         { return this.page.locator('p:has-text("Your email or password is incorrect")'); }
  get logoutLink()         { return this.page.locator('a[href="/logout"]'); }
  get loggedInText()       { return this.page.locator('a:has-text("Logged in as")'); }

  async goto() {
    await this.navigate('/login');
    await expect(this.page.locator('h2:has-text("Login to your account")')).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithValidCredentials() {
    await this.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
    await expect(this.logoutLink).toBeVisible({ timeout: 15000 });
  }

  async verifyLoginSuccess() {
    await expect(this.logoutLink).toBeVisible();
    await expect(this.loggedInText).toBeVisible();
  }

  async verifyLoginFailure() {
    await expect(this.loginError).toBeVisible();
  }
}
