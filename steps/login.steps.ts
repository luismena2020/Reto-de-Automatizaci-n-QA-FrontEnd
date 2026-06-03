import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPage } from "../pages/LoginPage";

Given("el usuario navega a SauceDemo", async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigate();
});

When(
  "inicia sesión con usuario {string} y contraseña {string}",
  async function (user, pass) {
    await this.loginPage.login(user, pass);
  }
);

Then("debe visualizar la página de productos", async function () {
  await this.loginPage.validateProductsPage();
});

Then("debe visualizar un mensaje de usuario bloqueado", async function () {
  await this.loginPage.validateLockedUserMessage();
});