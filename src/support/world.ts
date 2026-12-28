import { setWorldConstructor, World } from "@cucumber/cucumber";

import { CartPage } from "../pages/cart-page.ts";
import { CheckoutCompletePage } from "../pages/checkout-complete-page.ts";
import { CheckoutInformationPage } from "../pages/checkout-information-page.ts";
import { CheckoutOverviewPage } from "../pages/checkout-overview-page.ts";
import { InventoryPage } from "../pages/inventory-page.ts";
import { LoginPage } from "../pages/login-page.ts";
import type { BrowserContext } from "@playwright/test";

export class E2eWorld extends World {
  cartPage!: CartPage;
  checkoutCompletePage!: CheckoutCompletePage;
  checkoutInformationPage!: CheckoutInformationPage;
  checkoutOverviewPage!: CheckoutOverviewPage;
  context?: BrowserContext;
  inventoryPage!: InventoryPage;
  loginPage!: LoginPage;

  readonly knownHosts = new Set<string>();
  readonly unlistedHosts = new Set<string>();

  async start(context: BrowserContext) {
    this.context = context;
    const page = await context.newPage();
    this.loginPage = new LoginPage(page);
    this.inventoryPage = new InventoryPage(page);
    this.cartPage = new CartPage(page);
    this.checkoutInformationPage = new CheckoutInformationPage(page);
    this.checkoutOverviewPage = new CheckoutOverviewPage(page);
    this.checkoutCompletePage = new CheckoutCompletePage(page);
  }
}

setWorldConstructor(E2eWorld);
