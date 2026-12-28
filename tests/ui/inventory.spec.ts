import { test, expect } from '../../src/fixtures/testFixtures';
import { SAMPLE_PRODUCTS } from '../../src/data/testData';

test.describe('Inventory & Cart Management', () => {
  test(
    'sorts products by price from low to high',
    { tag: ['@smoke', '@ui'] },
    async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.sortBy('lohi');
      const prices = await authenticatedInventoryPage.getProductPrices();
      const sortedPrices = [...prices].sort((a, b) => a - b);

      expect(prices.length).toBeGreaterThan(0);
      expect(prices).toEqual(sortedPrices);
    },
  );

  test(
    'sorts products alphabetically from Z to A',
    { tag: ['@regression', '@ui'] },
    async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.sortBy('za');
      const names = await authenticatedInventoryPage.getProductNames();
      const expectedOrder = [...names].sort((a, b) => b.localeCompare(a));

      expect(names).toEqual(expectedOrder);
    },
  );

  test(
    'updates cart badge accurately when adding and removing items',
    { tag: ['@smoke', '@ui'] },
    async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.addProductToCart(SAMPLE_PRODUCTS.backpack);
      await authenticatedInventoryPage.expectCartCount(1);

      await authenticatedInventoryPage.addProductToCart(SAMPLE_PRODUCTS.bikeLight);
      await authenticatedInventoryPage.expectCartCount(2);

      await authenticatedInventoryPage.removeProductFromCart(SAMPLE_PRODUCTS.backpack);
      await authenticatedInventoryPage.expectCartCount(1);

      await authenticatedInventoryPage.removeProductFromCart(SAMPLE_PRODUCTS.bikeLight);
      await authenticatedInventoryPage.expectCartCount(0);
    },
  );
});
