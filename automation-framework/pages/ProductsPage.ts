import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  constructor(page: Page) { super(page); }

  get searchInput()          { return this.page.locator('#search_product'); }
  get searchButton()         { return this.page.locator('#submit_search'); }
  get productCards()         { return this.page.locator('.product-image-wrapper'); }
  get productNames()         { return this.page.locator('.productinfo p'); }
  get productPrices()        { return this.page.locator('.productinfo h2'); }
  get addToCartButtons()     { return this.page.locator('.productinfo a.add-to-cart'); }
  get viewProductButtons()   { return this.page.locator('a:has-text("View Product")'); }
  get continueShoppingBtn()  { return this.page.locator('button:has-text("Continue Shopping")'); }
  get viewCartButton()       { return this.page.locator('u:has-text("View Cart")'); }
  get searchedTitle()        { return this.page.locator('h2:has-text("Searched Products")'); }

  async goto() {
    await this.navigate('/products');
    await expect(this.page.locator('h2:has-text("All Products")')).toBeVisible();
  }

  async searchProduct(keyword: string) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
    await expect(this.searchedTitle).toBeVisible();
  }

  async getProductCount(): Promise<number> { return this.productCards.count(); }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
    await expect(this.continueShoppingBtn).toBeVisible();
  }

  async addProductToCartAndViewCart() {
    await this.addToCartButtons.first().click();
    await this.viewCartButton.click();
  }

  async viewProductDetails(index: number = 0) {
    await this.viewProductButtons.nth(index).click();
  }

  async getProductNameAt(index: number): Promise<string> {
    return this.productNames.nth(index).textContent() ?? '';
  }
}
