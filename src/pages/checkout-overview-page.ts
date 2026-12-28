import { toCents } from "./money.ts";
import type { Locator, Page } from "@playwright/test";

const readAmount = async (line: Locator, label: string) => {
  const text = await line.innerText();
  return toCents(text.replace(`${label}: `, ""));
};

export class CheckoutOverviewPage {
  readonly prices: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.prices = page.getByTestId("inventory-item-price");
  }

  async readPricesInCents() {
    const prices = await this.prices.allInnerTexts();
    return prices.map(toCents);
  }

  async readTotalsInCents() {
    return {
      subtotal: await readAmount(
        this.page.getByTestId("subtotal-label"),
        "Item total"
      ),
      tax: await readAmount(this.page.getByTestId("tax-label"), "Tax"),
      total: await readAmount(this.page.getByTestId("total-label"), "Total"),
    };
  }

  async finish() {
    await this.page.getByTestId("finish").click();
  }
}
