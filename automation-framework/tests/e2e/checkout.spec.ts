import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

async function addProductAndGoToCheckout(page: any) {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  await productsPage.goto();
  await productsPage.addProductToCartAndViewCart();
  await cartPage.proceedToCheckout();
}

test.describe('Checkout Tests', () => {

  test('@smoke Checkout page shows delivery address', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await addProductAndGoToCheckout(page);
    await checkoutPage.verifyCheckoutPage();
    await expect(checkoutPage.addressDelivery).toBeVisible();
  });

  test('@smoke Checkout page lists order items', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await addProductAndGoToCheckout(page);
    expect(await checkoutPage.cartItems.count()).toBeGreaterThan(0);
  });

  test('@regression Place order navigates to payment page', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await addProductAndGoToCheckout(page);
    await checkoutPage.addOrderComment('Automated test order');
    await checkoutPage.placeOrder();
    await expect(page).toHaveURL(/payment/);
  });

  test('@smoke Complete order end-to-end', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await addProductAndGoToCheckout(page);
    await checkoutPage.addOrderComment('E2E automated test order');
    await checkoutPage.placeOrder();
    await checkoutPage.fillPaymentDetails('Meera Test', '4242424242424242', '123', '12', '2027');
    await checkoutPage.confirmOrder();
    await checkoutPage.verifyOrderSuccess();
  });

  test('@regression Order confirmation displays success message', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await addProductAndGoToCheckout(page);
    await checkoutPage.placeOrder();
    await checkoutPage.fillPaymentDetails('Meera Test', '4111111111111111', '456', '06', '2026');
    await checkoutPage.confirmOrder();
    await expect(
      page.locator('h2:has-text("Order Placed!")').or(page.locator('[data-qa="order-placed"]'))
    ).toBeVisible({ timeout: 20000 });
  });
});
