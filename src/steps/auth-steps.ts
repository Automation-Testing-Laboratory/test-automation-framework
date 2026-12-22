import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import { loadUsers } from "../fixtures/users.ts";
import type { E2eWorld } from "../support/world.ts";

// Loaded with the step file, so invalid data fails before any scenario runs.
const users = loadUsers();

Given("the customer is on the login page", async function (this: E2eWorld) {
  await this.loginPage.open();
});

Given("the customer is logged in", async function (this: E2eWorld) {
  await this.loginPage.open();
  await this.loginPage.logIn(users.standard);
  await expect(this.inventoryPage.products.first()).toBeVisible();
});

When(
  "the customer logs in as a standard user",
  async function (this: E2eWorld) {
    await this.loginPage.logIn(users.standard);
  }
);

Then(
  "the customer sees the product inventory",
  async function (this: E2eWorld) {
    await expect(this.inventoryPage.products.first()).toBeVisible();
  }
);
