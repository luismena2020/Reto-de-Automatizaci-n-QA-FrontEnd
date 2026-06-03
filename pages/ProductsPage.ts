import { Page } from "@playwright/test";

export class ProductsPage {

  constructor(private page: Page) {}

  async addProduct(productName: string) {

    const product = this.page.locator(".inventory_item")
      .filter({ hasText: productName });

    await product.getByRole("button").click();
  }

  async openCart() {
    await this.page.locator(".shopping_cart_link").click();
  }

  async cartBadgeCount() {
    return await this.page.locator(".shopping_cart_badge").textContent();
  }
}