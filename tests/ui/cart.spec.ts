// spec: spec/test.plan.md
// seed: tests/ui/seed.spec.ts

import { test, expect } from '../../fixtures/pages';

test.describe('Cart management', () => {
  test('Add one product and verify inventory and cart badge', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await expect(inventoryPage.productRemoveButton('sauce-labs-backpack')).toBeVisible();
    await expect(inventoryPage.cartLink).toContainText('1');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
    await expect(cartPage.itemPrices).toHaveText('$29.99');
    await expect(cartPage.checkoutButton).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeVisible();
  });

  test('Add multiple products and verify cart quantity', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await expect(inventoryPage.productRemoveButton('sauce-labs-backpack')).toBeVisible();
    await expect(inventoryPage.productRemoveButton('sauce-labs-bike-light')).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await expect(cartPage.itemPrices).toHaveText(['$29.99', '$9.99']);
  });

  test('Continue shopping after removing an item', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.removeProduct('sauce-labs-backpack');
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.cartBadge).toHaveCount(0);
    await expect(inventoryPage.productAddButton('sauce-labs-backpack')).toBeVisible();
  });

  test('Remove a product from the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-fleece-jacket');
    await inventoryPage.openCart();
    await expect(cartPage.text('Sauce Labs Fleece Jacket', true)).toBeVisible();
    await expect(cartPage.text('$49.99', true)).toBeVisible();

    await cartPage.removeProduct('sauce-labs-fleece-jacket');
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('Remove a product from inventory', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-bolt-t-shirt');
    await inventoryPage.removeProduct('sauce-labs-bolt-t-shirt');
    await expect(inventoryPage.productAddButton('sauce-labs-bolt-t-shirt')).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    await inventoryPage.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('Update the cart badge count when removing one of multiple items', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeProduct('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.productRemoveButton('sauce-labs-bike-light')).toBeVisible();

    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Bike Light');
    await expect(cartPage.cartBadge).toHaveText('1');
  });
});
