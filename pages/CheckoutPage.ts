import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly completeHeader: Locator;
  readonly errorMessage: Locator;
  readonly title: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly completeText: Locator;
  readonly backToProducts: Locator;
  readonly cartBadge: Locator;

  constructor(private page: Page) {
    this.completeHeader = page.getByTestId('complete-header');
    this.errorMessage = page.getByTestId('error');
    this.title = page.getByTestId('title');
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.paymentInfo = page.locator('[data-test="payment-info-value"]');
    this.shippingInfo = page.locator('[data-test="shipping-info-value"]');
    this.completeText = page.getByTestId('complete-text');
    this.backToProducts = page.getByTestId('back-to-products');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async start() { await this.page.getByTestId('checkout').click(); }

  async fillInfo(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.continueButton.click();
  }

  async finish() { await this.page.getByTestId('finish').click(); }
  async cancel() { await this.cancelButton.click(); }
  async back() { await this.backToProducts.click(); }

  async fillAndContinue(first: string, last: string, zip: string) {
    await this.fillInfo(first, last, zip);
  }

  text(text: string, exact = true) {
    return this.page.getByText(text, { exact });
  }
}