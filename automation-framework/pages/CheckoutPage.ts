import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  constructor(page: Page) { super(page); }

  get addressDelivery()     { return this.page.locator('#address_delivery'); }
  get orderComment()        { return this.page.locator('textarea[name="message"]'); }
  get placeOrderButton()    { return this.page.locator('a:has-text("Place Order")'); }
  get cartItems()           { return this.page.locator('#cart_info tbody tr'); }
  get cardNameInput()       { return this.page.locator('[data-qa="name-on-card"]'); }
  get cardNumberInput()     { return this.page.locator('[data-qa="card-number"]'); }
  get cvcInput()            { return this.page.locator('[data-qa="cvc"]'); }
  get expiryMonthInput()    { return this.page.locator('[data-qa="expiry-month"]'); }
  get expiryYearInput()     { return this.page.locator('[data-qa="expiry-year"]'); }
  get confirmOrderButton()  { return this.page.locator('[data-qa="pay-button"]'); }
  get orderSuccessMessage() { return this.page.locator('[data-qa="order-placed"]'); }
  get downloadInvoiceBtn()  { return this.page.locator('a:has-text("Download Invoice")'); }

  async verifyCheckoutPage() {
    await expect(this.page).toHaveURL(/checkout/);
    await expect(this.addressDelivery).toBeVisible();
  }

  async addOrderComment(comment: string) { await this.orderComment.fill(comment); }

  async placeOrder() {
    await this.placeOrderButton.click();
    await expect(this.page).toHaveURL(/payment/);
  }

  async fillPaymentDetails(cardName: string, cardNumber: string, cvc: string, month: string, year: string) {
    await this.cardNameInput.fill(cardName);
    await this.cardNumberInput.fill(cardNumber);
    await this.cvcInput.fill(cvc);
    await this.expiryMonthInput.fill(month);
    await this.expiryYearInput.fill(year);
  }

  async confirmOrder() { await this.confirmOrderButton.click(); }

  async verifyOrderSuccess() {
    await expect(this.orderSuccessMessage).toBeVisible({ timeout: 20000 });
  }

  async downloadInvoice() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.downloadInvoiceBtn.click(),
    ]);
    return download;
  }
}
