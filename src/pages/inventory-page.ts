import type { Locator, Page } from "@playwright/test";

export class InventoryPage {
  readonly products: Locator;

  constructor(page: Page) {
    this.products = page.getByTestId("inventory-item");
  }
}
