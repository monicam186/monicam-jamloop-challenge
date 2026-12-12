import { expect, Page } from "@playwright/test";
import { BasePage } from "./base-page";

export class LoginPage extends BasePage {
  private readonly form = this.page.locator("#login-form");
  readonly username = this.page.getByRole("textbox", { name: "Username" });
  readonly password = this.page.getByRole("textbox", { name: "Password" });
  readonly formSignInButton = this.form.getByRole("button", { name: "Sign In" });
  readonly forgotPasswordLink = this.page.getByRole("link", { name: "I forgot my password" });
  readonly incorrectCredentialsError = this.page.getByText("Username or password is incorrect.");


  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.page.goto("/login");
  }

  async expectLoaded() {
    await expect(this.page.getByRole("heading", { name: "Welcome back!" })).toBeVisible();
    await expect(this.page.getByRole("heading", { name: "Please sign in to continue" })).toBeVisible();
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.forgotPasswordLink).toBeVisible();
  }

  async enterCredentials(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
  }

  async clickSignInButton() {
    await this.formSignInButton.click();
  }

  async clickForgotPasswordLink() {
    await this.forgotPasswordLink.click();
  }

  async expectIncorrectCredentialsError() {
    await expect(this.incorrectCredentialsError).toBeVisible();
  }

}