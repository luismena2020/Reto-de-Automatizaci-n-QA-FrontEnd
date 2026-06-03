import { Before, After } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { setDefaultTimeout } from "@cucumber/cucumber";

setDefaultTimeout(30000);

Before(async function () {

  this.browser = await chromium.launch({
    headless: false,
    slowMo: 1500
  });

  this.page = await this.browser.newPage();
});

After(async function () {
  await this.browser.close();
});