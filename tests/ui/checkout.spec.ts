// spec: spec/test.plan.md
// seed: tests/ui/seed.spec.ts

import { test, expect } from '../../fixtures/pages';

test.describe('Checkout', () => {
  test('Complete checkout for one item', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await expect(cartPage.text('Sauce Labs Backpack', true)).toBeVisible();

    await cartPage.startCheckout();
    await checkoutPage.fillInfo('Test', 'User', '12345');

    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutPage.itemNames).toHaveText('Sauce Labs Backpack');
    await expect(checkoutPage.itemPrices).toHaveText('$29.99');
    await expect(checkoutPage.paymentInfo).toHaveText('SauceCard #31337');
    await expect(checkoutPage.shippingInfo).toHaveText('Free Pony Express Delivery!');
    await expect(checkoutPage.text('Item total: $29.99', true)).toBeVisible();
    await expect(checkoutPage.text('Tax: $2.40', true)).toBeVisible();
    await expect(checkoutPage.text('Total: $32.39', true)).toBeVisible();

    await checkoutPage.finish();
    await expect(checkoutPage.title).toHaveText('Checkout: Complete!');
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(checkoutPage.completeText).toContainText('dispatched');
    await expect(checkoutPage.cartBadge).toHaveCount(0);
    await expect(checkoutPage.backToProducts).toBeVisible();

    await checkoutPage.back();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(checkoutPage.cartBadge).toHaveCount(0);
  });

  test('Complete checkout for multiple items', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(2);

    await cartPage.startCheckout();
    await checkoutPage.fillInfo('Test', 'User', '12345');

    await expect(checkoutPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await expect(checkoutPage.text('Item total: $39.98', true)).toBeVisible();
    await expect(checkoutPage.text('Tax: $3.20', true)).toBeVisible();
    await expect(checkoutPage.text('Total: $43.18', true)).toBeVisible();

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(checkoutPage.completeText).toContainText('dispatched');
    await expect(checkoutPage.cartBadge).toHaveCount(0);

    await checkoutPage.back();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(checkoutPage.cartBadge).toHaveCount(0);
  });

  test('Cancel checkout from information step', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.startCheckout();
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');

    await checkoutPage.cancel();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('Cancel checkout from overview step', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.startCheckout();
    await checkoutPage.fillInfo('Test', 'User', '12345');

    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutPage.text('Item total: $29.99', true)).toBeVisible();
    await checkoutPage.cancel();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(checkoutPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.productRemoveButton('sauce-labs-backpack')).toBeVisible();
  });

  test('Prevent checkout with missing first name', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.startCheckout();

    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
    await expect(checkoutPage.firstName).toBeVisible();
    await expect(checkoutPage.lastName).toBeVisible();
    await expect(checkoutPage.postalCode).toBeVisible();

    await checkoutPage.lastName.fill('User');
    await checkoutPage.postalCode.fill('12345');
    await checkoutPage.continueButton.click();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });

  test('Prevent checkout with missing last name', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.startCheckout();

    await checkoutPage.firstName.fill('Test');
    await checkoutPage.postalCode.fill('12345');
    await expect(checkoutPage.firstName).toHaveValue('Test');
    await expect(checkoutPage.postalCode).toHaveValue('12345');

    await checkoutPage.continueButton.click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.errorMessage).toHaveText('Error: Last Name is required');
  });

  test('Prevent checkout with missing postal code', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.startCheckout();

    await checkoutPage.firstName.fill('Test');
    await checkoutPage.lastName.fill('User');
    await expect(checkoutPage.firstName).toHaveValue('Test');
    await expect(checkoutPage.lastName).toHaveValue('User');

    await checkoutPage.continueButton.click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
  });

  test('Verify checkout with an empty cart', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.goto();
    await inventoryPage.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    await cartPage.startCheckout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');

    await checkoutPage.cancel();
    await expect(page).toHaveURL(/cart\.html/);
    await cartPage.continueShopping();
    await inventoryPage.addProduct('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
