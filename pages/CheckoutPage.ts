import { Page } from "@playwright/test";

export class CheckoutPage {

  constructor(private page: Page) {}

  async completeCheckout(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {

    console.log("CLICK CART");
    await this.page.locator(".shopping_cart_link").click();

     console.log("CLICK CHECKOUT");
    await this.page.locator("#checkout").click();

    console.log("FILL FORM");
    await this.page.locator("#first-name").fill(firstName);
    await this.page.locator("#last-name").fill(lastName);
    await this.page.locator("#postal-code").fill(postalCode);

    console.log("CONTINUE");
    await this.page.locator("#continue").click();

    console.log("FINISH");
    await this.page.locator("#finish").click();

    console.log("DONE");
  }
}