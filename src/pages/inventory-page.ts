import type { Locator, Page } from "@playwright/test";

// Whole cents, because decimal money is not exact in floating point.
const toCents = (price: string) => {
  // Number("") is 0, so blank prices would look sorted.
  if (!/^\$\d+(?:\.\d+)?$/u.test(price)) {
    throw new Error(`Not a price: "${price}"`);
  }
  return Math.round(Number(price.slice(1)) * 100);
};

export class InventoryPage {
  readonly cartBadge: Locator;
  readonly prices: Locator;
  readonly products: Locator;
  readonly sortMenu: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.prices = page.getByTestId("inventory-item-price");
    this.products = page.getByTestId("inventory-item");
    this.sortMenu = page.getByTestId("product-sort-container");
  }

  async sortByPriceLowToHigh() {
    await this.sortMenu.selectOption("lohi");
  }

  async addFirstProductToCart() {
    await this.products
      .first()
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async removeFirstProductFromCart() {
    await this.products.first().getByRole("button", { name: "Remove" }).click();
  }

  async readPricesInCents() {
    const prices = await this.prices.allInnerTexts();
    return prices.map(toCents);
  }

  async open() {
    await this.page.goto("/inventory.html");
  }
}
