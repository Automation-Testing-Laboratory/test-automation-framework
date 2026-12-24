import type { Locator, Page } from "@playwright/test";

export class InventoryPage {
  readonly products: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.products = page.getByTestId("inventory-item");
  }

  async open() {
    await this.page.goto("/inventory.html");
  }
}
