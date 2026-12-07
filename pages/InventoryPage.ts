import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly sortSelect: Locator;
  readonly cartLink: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly items: Locator;

  constructor(private page: Page) {
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.items = page.getByTestId('inventory-item');
  }

  async goto() {
    await this.page.goto('/inventory.html');
    await expect(this.title).toHaveText('Products');
  }

  async addToCart(productName: string) {
    await this.page.getByTestId('inventory-item')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async addProduct(productId: string) {
    await this.page.getByTestId(`add-to-cart-${productId}`).click();
  }

  async removeProduct(productId: string) {
    await this.page.getByTestId(`remove-${productId}`).click();
  }

  productAddButton(productId: string) {
    return this.page.getByTestId(`add-to-cart-${productId}`);
  }

  productRemoveButton(productId: string) {
    return this.page.getByTestId(`remove-${productId}`);
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortSelect.selectOption(option);
  }

  async openCart() {
    await this.cartLink.click();
  }
}