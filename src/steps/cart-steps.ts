import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import type { E2eWorld } from "../support/world.ts";

When(
  "the customer adds a product to the cart",
  async function (this: E2eWorld) {
    await this.inventoryPage.addFirstProductToCart();
  }
);

Then(
  "the cart badge shows {string}",
  async function (this: E2eWorld, count: string) {
    await expect(this.inventoryPage.cartBadge).toHaveText(count);
  }
);

When(
  "the customer removes the product from the cart",
  async function (this: E2eWorld) {
    await this.inventoryPage.removeFirstProductFromCart();
  }
);

Then("the cart has no badge", async function (this: E2eWorld) {
  // The application removes the badge. It does not show 0.
  await expect(this.inventoryPage.cartBadge).toHaveCount(0);
});
