import { test, expect } from '../../src/fixtures/testFixtures';
import { CHECKOUT_CUSTOMER, SAMPLE_PRODUCTS } from '../../src/data/testData';

test.describe('End-to-End Checkout Flow', () => {
  test(
    'completes multi-item purchase and validates order subtotal',
    { tag: ['@smoke', '@e2e', '@ui'] },
    async ({ authenticatedInventoryPage, cartPage, checkoutPage }) => {
      const firstPrice = await authenticatedInventoryPage.getProductPrice(SAMPLE_PRODUCTS.backpack);
      const secondPrice = await authenticatedInventoryPage.getProductPrice(
        SAMPLE_PRODUCTS.bikeLight,
      );
      const expectedSubtotal = Number((firstPrice + secondPrice).toFixed(2));

      await authenticatedInventoryPage.addProductToCart(SAMPLE_PRODUCTS.backpack);
      await authenticatedInventoryPage.addProductToCart(SAMPLE_PRODUCTS.bikeLight);
      await authenticatedInventoryPage.expectCartCount(2);
      await authenticatedInventoryPage.goToCart();

      await cartPage.expectCartItemsCount(2);
      await cartPage.expectItemInCart(SAMPLE_PRODUCTS.backpack);
      await cartPage.expectItemInCart(SAMPLE_PRODUCTS.bikeLight);
      await cartPage.proceedToCheckout();

      await checkoutPage.fillCustomerInfo(CHECKOUT_CUSTOMER);
      await checkoutPage.continueToOverview();

      const displayedSubtotal = await checkoutPage.getDisplayedSubtotal();
      expect(displayedSubtotal).toBe(expectedSubtotal);

      await checkoutPage.finishOrder();
      await checkoutPage.expectOrderConfirmed();
    },
  );

  test(
    'blocks checkout progression when required customer fields are empty',
    { tag: ['@regression', '@ui'] },
    async ({ authenticatedInventoryPage, cartPage, checkoutPage }) => {
      await authenticatedInventoryPage.addProductToCart(SAMPLE_PRODUCTS.boltTShirt);
      await authenticatedInventoryPage.goToCart();
      await cartPage.proceedToCheckout();

      await checkoutPage.continueToOverview();
      await checkoutPage.expectErrorMessage('First Name is required');
    },
  );
});
