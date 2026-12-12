import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly link: Locator;
  readonly badge: Locator;
  readonly itemNames: Locator;

  constructor(private readonly page: Page) {
    this.link = page.locator('[data-test="shopping-cart-link"]');
    this.badge = page.locator('[data-test="shopping-cart-badge"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
  }

  async open() {
    await this.link.click();
    await this.page.waitForURL(/\/cart\.html$/);
  }

  async remove(product: string) {
    const testId = `remove-${product.toLowerCase().replace(/\s+/g, '-')}`;
    await this.page.locator(`[data-test="${testId}"]`).click();
  }
}
