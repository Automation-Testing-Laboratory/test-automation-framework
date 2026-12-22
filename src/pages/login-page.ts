import type { Page } from "@playwright/test";

import type { Credentials } from "../fixtures/users.ts";

export class LoginPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get error() {
    return this.page.getByTestId("error");
  }

  get loginButton() {
    return this.page.getByTestId("login-button");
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
