import { expect, Page } from "@playwright/test";
import { BasePage } from "./base-page";

export class HomePage extends BasePage {
  readonly signInMenuButton = this.page.getByRole("button", { name: "Sign In" });

  constructor(page: Page) {
    super(page);
  }

  async clickSignIn() {
    await this.signInMenuButton.click();
  }

  async expectSignInButton() {
    await expect(this.signInMenuButton).toBeVisible();
  }
}
