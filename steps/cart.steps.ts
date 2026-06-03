 import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { ProductsPage } from "../pages/ProductsPage";
import { CartPage } from "../pages/CartPage";

When(
  "agrega el producto {string} al carrito",
  async function (productName: string) {

    this.productsPage = new ProductsPage(this.page);

    await this.productsPage.addProduct(productName);
  }
);

Then(
  "el carrito debe contener {int} producto",
  async function (count: number) {

    const badge = await this.productsPage.cartBadgeCount();

    expect(Number(badge)).toBe(count);
  }
);

When("abre el carrito de compras", async function () {
  await this.productsPage.openCart();
});

Then(
  "debe visualizar el producto {string}",
  async function (productName: string) {

    this.cartPage = new CartPage(this.page);

    await this.cartPage.verifyProduct(productName);
  }
);