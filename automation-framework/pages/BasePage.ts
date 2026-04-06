import { Page, Locator, expect } from "@playwright/test";

export class BasePage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async navigate(path: string = "/") { await this.page.goto(path); }
  async waitForPageLoad() { await this.page.waitForLoadState("networkidle"); }
  async getTitle(): Promise<string> { return this.page.title(); }
  async scrollToBottom() { await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); }

  getNavLink(text: string): Locator { return this.page.locator(`a:has-text("${text}")`).first(); }
  async clickNavLink(text: string) { await this.getNavLink(text).click(); }
  async isLoggedIn(): Promise<boolean> { return this.page.locator("a[href='/logout']").isVisible(); }
  async logout() {
    await this.clickNavLink("Logout");
    await expect(this.page).toHaveURL(/login/);
  }
}
