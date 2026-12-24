import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import type { E2eWorld } from "../support/world.ts";

When(
  "the customer sorts the products by price from low to high",
  async function (this: E2eWorld) {
    await this.inventoryPage.sortByPriceLowToHigh();
  }
);

Then(
  "no product is cheaper than the one before it",
  async function (this: E2eWorld) {
    await expect(async () => {
      const prices = await this.inventoryPage.readPricesInCents();
      // An empty or single-item list is always in order.
      expect(prices.length).toBeGreaterThan(1);
      // A product without a price would not change the order.
      expect(prices).toHaveLength(await this.inventoryPage.products.count());
      expect(prices).toEqual(prices.toSorted((a, b) => a - b));
    }).toPass({ timeout: 5000 });
  }
);
