import type { Locator, Page } from "@playwright/test";

export class CartPage {
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.checkoutButton = page.getByTestId("checkout");
  }

  async checkOut() {
    await this.checkoutButton.click();
  }
}
