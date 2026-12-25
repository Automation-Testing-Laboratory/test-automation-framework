import { defineParameterType, Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import { loadCheckoutInformation } from "../fixtures/checkout.ts";
import { startCheckoutWithTwoProducts } from "../flows/checkout-flow.ts";
import type { CheckoutInformation } from "../fixtures/checkout.ts";
import type { E2eWorld } from "../support/world.ts";

// Loaded with the step file, so invalid data fails before any scenario runs.
const information = loadCheckoutInformation();

const fields: Record<string, keyof CheckoutInformation> = {
  "first name": "firstName",
  "last name": "lastName",
  "postal code": "postalCode",
};

// A misspelled field name makes the step undefined, so `npm run check` fails.
defineParameterType({
  name: "checkoutField",
  regexp: Object.keys(fields),
  transformer: (name: string) => fields[name],
});

Given(
  "the customer starts a checkout with two products",
  async function (this: E2eWorld) {
    await startCheckoutWithTwoProducts(this);
  }
);

When(
  "the customer submits complete checkout information",
  async function (this: E2eWorld) {
    await this.checkoutInformationPage.submit(information);
  }
);

When(
  "the customer submits checkout information without a {checkoutField}",
  async function (this: E2eWorld, field: keyof CheckoutInformation) {
    await this.checkoutInformationPage.submit({ ...information, [field]: "" });
  }
);

Then(
  "the checkout is rejected with {string}",
  async function (this: E2eWorld, message: string) {
    await expect(this.checkoutInformationPage.error).toHaveText(message);
  }
);

Then(
  "the subtotal is the sum of the two product prices",
  async function (this: E2eWorld) {
    // Wait for the products, because reading a list of prices does not wait.
    await expect(this.checkoutOverviewPage.prices).toHaveCount(2);
    const prices = await this.checkoutOverviewPage.readPricesInCents();
    const { subtotal } = await this.checkoutOverviewPage.readTotalsInCents();
    expect(subtotal).toBe(prices.reduce((sum, price) => sum + price, 0));
  }
);

Then("the total is the subtotal plus tax", async function (this: E2eWorld) {
  const { subtotal, tax, total } =
    await this.checkoutOverviewPage.readTotalsInCents();
  expect(total).toBe(subtotal + tax);
});

When("the customer finishes the order", async function (this: E2eWorld) {
  await this.checkoutOverviewPage.finish();
});

Then(
  "the customer sees that the order is completed",
  async function (this: E2eWorld) {
    await expect(this.checkoutCompletePage.confirmation).toHaveText(
      "Thank you for your order!"
    );
  }
);
