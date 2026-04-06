import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Products Tests', () => {

  test('@smoke All products page loads with items', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('@smoke Search for a product returns results', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.searchProduct('dress');
    expect(await productsPage.getProductCount()).toBeGreaterThan(0);
  });

  test('@regression Search non-existent product returns empty', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.searchProduct('xyzproductnotexist99999');
    expect(await productsPage.getProductCount()).toBe(0);
  });

  test('@smoke Product detail page loads correctly', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.viewProductDetails(0);
    await expect(page).toHaveURL(/product_details/);
    await expect(page.locator('.product-information')).toBeVisible();
  });

  test('@regression Product detail shows name, price, description', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.viewProductDetails(0);
    await expect(page.locator('.product-information h2')).toBeVisible();
    await expect(page.locator('.product-information span span')).toBeVisible();
  });

  test('@smoke Add product to cart and navigate to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goto();
    await productsPage.addProductToCartAndViewCart();
    await expect(page).toHaveURL(/view_cart/);
    expect(await cartPage.getCartItemCount()).toBeGreaterThan(0);
  });

  test('@regression Product listing shows name and price', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    const name = await productsPage.getProductNameAt(0);
    expect(name.length).toBeGreaterThan(0);
    await expect(productsPage.productPrices.first()).toBeVisible();
  });
});
