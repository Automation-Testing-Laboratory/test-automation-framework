import type { Locator, Page } from "@playwright/test";

import type { CheckoutInformation } from "../fixtures/checkout.ts";

export class CheckoutInformationPage {
  readonly error: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.error = page.getByTestId("error");
  }

  async submit({ firstName, lastName, postalCode }: CheckoutInformation) {
    await this.page.getByTestId("firstName").fill(firstName);
    await this.page.getByTestId("lastName").fill(lastName);
    await this.page.getByTestId("postalCode").fill(postalCode);
    await this.page.getByTestId("continue").click();
  }
}
