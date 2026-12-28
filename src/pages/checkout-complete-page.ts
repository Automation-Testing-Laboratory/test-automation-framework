import type { Locator, Page } from "@playwright/test";

export class CheckoutCompletePage {
  readonly confirmation: Locator;

  constructor(page: Page) {
    this.confirmation = page.getByTestId("complete-header");
  }
}
