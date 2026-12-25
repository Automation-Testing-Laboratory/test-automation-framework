import { toCents } from "./money.ts";
import type { Locator, Page } from "@playwright/test";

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

  async addProductToCart(index: number) {
    await this.products
      .nth(index)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async openCart() {
    await this.page.getByTestId("shopping-cart-link").click();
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
