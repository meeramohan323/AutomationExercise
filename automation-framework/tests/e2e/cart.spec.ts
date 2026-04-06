import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Cart Tests', () => {

  test.beforeEach(async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.goto();
    if (!(await cartPage.isCartEmpty())) {
      await cartPage.removeAllItems();
    }
  });

  test('@smoke Empty cart shows empty state', async ({ page }) => {
    const cartPage = new CartPage(page);
    await expect(page.locator('#empty_cart')).toBeVisible();
  });

  test('@smoke Add single product to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goto();
    await productsPage.addProductToCartAndViewCart();
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('@regression Add multiple products to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goto();
    await productsPage.addFirstProductToCart();
    await productsPage.continueShoppingBtn.click();
    await productsPage.addToCartButtons.nth(1).click();
    await productsPage.viewCartButton.click();
    expect(await cartPage.getCartItemCount()).toBe(2);
  });

  test('@smoke Remove product from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goto();
    await productsPage.addProductToCartAndViewCart();
    await cartPage.removeAllItems();
    await page.waitForTimeout(1000);
    expect(await cartPage.isCartEmpty()).toBe(true);
  });

  test('@regression Cart persists after navigation', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goto();
    await productsPage.addProductToCartAndViewCart();
    const productName = await cartPage.getProductNameAt(0);
    await page.goto('/');
    await cartPage.goto();
    await cartPage.verifyProductInCart(productName);
  });

  test('@smoke Cart shows correct product details', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goto();
    await productsPage.addProductToCartAndViewCart();
    expect((await cartPage.getProductNameAt(0)).length).toBeGreaterThan(0);
    expect(await cartPage.getProductPriceAt(0)).toContain('Rs.');
  });

  test('@smoke Proceed to checkout from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goto();
    await productsPage.addProductToCartAndViewCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout/);
  });
});
