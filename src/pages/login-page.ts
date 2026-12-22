import type { Locator, Page } from "@playwright/test";

import type { Credentials } from "../fixtures/users.ts";

export class LoginPage {
  readonly error: Locator;
  readonly loginButton: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.error = page.getByTestId("error");
    this.loginButton = page.getByTestId("login-button");
  }

  async open() {
    await this.page.goto("/");
  }

  async logIn({ username, password }: Credentials) {
    await this.page.getByTestId("username").fill(username);
    await this.page.getByTestId("password").fill(password);
    await this.loginButton.click();
  }
}
