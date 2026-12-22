import type { Locator, Page } from "@playwright/test";

// Whole cents, because decimal money is not exact in floating point.
const toCents = (price: string) => {
  const cents = Math.round(Number(price.replace("$", "")) * 100);
  if (Number.isNaN(cents)) {
    throw new TypeError(`Not a price: "${price}"`);
  }
  return cents;
};

export class InventoryPage {
  readonly prices: Locator;
  readonly products: Locator;
  readonly sortMenu: Locator;

  constructor(page: Page) {
    this.prices = page.getByTestId("inventory-item-price");
    this.products = page.getByTestId("inventory-item");
    this.sortMenu = page.getByTestId("product-sort-container");
  }

  async sortByPriceLowToHigh() {
    await this.sortMenu.selectOption("lohi");
  }

  async readPricesInCents() {
    const prices = await this.prices.allInnerTexts();
    return prices.map(toCents);
  }
}
