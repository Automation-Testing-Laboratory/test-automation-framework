import { setWorldConstructor, World } from "@cucumber/cucumber";

import { InventoryPage } from "../pages/inventory-page.ts";
import { LoginPage } from "../pages/login-page.ts";
import type { BrowserContext } from "@playwright/test";

export class E2eWorld extends World {
  context!: BrowserContext;
  inventoryPage!: InventoryPage;
  loginPage!: LoginPage;

  readonly knownHosts = new Set<string>();
  readonly unlistedHosts = new Set<string>();

  async start(context: BrowserContext) {
    this.context = context;
    const page = await context.newPage();
    this.loginPage = new LoginPage(page);
    this.inventoryPage = new InventoryPage(page);
  }
}

setWorldConstructor(E2eWorld);
