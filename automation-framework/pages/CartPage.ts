import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) { super(page); }

  get cartItems()            { return this.page.locator('#cart_info_table tbody tr'); }
  get productNames()         { return this.page.locator('.cart_description h4 a'); }
  get productPrices()        { return this.page.locator('.cart_price p'); }
  get deleteButtons()        { return this.page.locator('.cart_quantity_delete'); }
  get proceedToCheckoutBtn() { return this.page.locator('.check_out'); }
  get emptyCartMessage()     { return this.page.locator('#empty_cart'); }

  async goto() {
    await this.navigate('/view_cart');
    await this.waitForPageLoad();
  }

  async getCartItemCount(): Promise<number> { return this.cartItems.count(); }
  async isCartEmpty(): Promise<boolean>     { return this.emptyCartMessage.isVisible(); }

  async removeAllItems() {
    const count = await this.deleteButtons.count();
    for (let i = count - 1; i >= 0; i--) {
      await this.deleteButtons.nth(i).click();
      await this.page.waitForTimeout(500);
    }
  }

  async proceedToCheckout() { await this.proceedToCheckoutBtn.click(); }

  async getProductNameAt(index: number): Promise<string> {
    return this.productNames.nth(index).textContent() ?? '';
  }

  async getProductPriceAt(index: number): Promise<string> {
    return this.productPrices.nth(index).textContent() ?? '';
  }

  async verifyProductInCart(productName: string) {
    await expect(this.page.locator(`.cart_description h4 a:has-text("${productName}")`)).toBeVisible();
  }
}
