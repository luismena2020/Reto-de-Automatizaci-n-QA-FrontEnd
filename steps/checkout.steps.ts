import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CheckoutPage } from "../pages/CheckoutPage";

When(
  "completa el checkout con:",
  async function (dataTable) {

    const data = dataTable.rowsHash();

    this.checkoutPage = new CheckoutPage(this.page);

    await this.checkoutPage.completeCheckout(
      data.firstName,
      data.lastName,
      data.postalCode
    );
  }
);

Then(
  "debe visualizar el mensaje {string}",
  async function (message: string) {

    await expect(
      this.page.locator(".complete-header")
    ).toHaveText(message);
  }
);