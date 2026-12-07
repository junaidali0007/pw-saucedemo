// spec: spec/test.plan.md
// seed: tests/ui/seed.spec.ts

import { test, expect } from '../../fixtures/pages';

test.describe('Product sorting', () => {
  test('Sort products alphabetically from A to Z', async ({ inventoryPage }) => {
    await inventoryPage.goto();

    await expect(inventoryPage.sortSelect).toHaveValue('az');
    await expect(inventoryPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);

    await inventoryPage.sortBy('az');
    await expect(inventoryPage.sortSelect).toHaveValue('az');
    await expect(inventoryPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('Sort products alphabetically from Z to A', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('za');
    await expect(inventoryPage.sortSelect).toHaveValue('za');
    await expect(inventoryPage.itemNames).toHaveText([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);
  });

  test('Sort products by price from low to high', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.sortSelect).toHaveValue('lohi');
    await expect(inventoryPage.itemNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
    await expect(inventoryPage.itemPrices).toHaveText(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);
  });

  test('Sort products by price from high to low', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.sortSelect).toHaveValue('hilo');
    await expect(inventoryPage.itemNames).toHaveText([
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Backpack',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Bike Light',
      'Sauce Labs Onesie',
    ]);
  });

  test('Switch sorting modes repeatedly', async ({ inventoryPage }) => {
    await inventoryPage.goto();

    await inventoryPage.sortBy('za');
    await expect(inventoryPage.sortSelect).toHaveValue('za');
    await expect(inventoryPage.itemNames.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');

    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.sortSelect).toHaveValue('lohi');
    await expect(inventoryPage.itemNames.first()).toHaveText('Sauce Labs Onesie');

    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.sortSelect).toHaveValue('hilo');
    await expect(inventoryPage.itemNames.first()).toHaveText('Sauce Labs Fleece Jacket');

    await inventoryPage.sortBy('az');
    await expect(inventoryPage.sortSelect).toHaveValue('az');
    await expect(inventoryPage.itemNames.first()).toHaveText('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('Preserve cart contents while sorting', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
  });
});
