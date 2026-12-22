import type { Page } from "@playwright/test";

export class InventoryPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get products() {
    return this.page.getByTestId("inventory-item");
  }

  async open() {
    await this.page.goto("/inventory.html");
  }
}
