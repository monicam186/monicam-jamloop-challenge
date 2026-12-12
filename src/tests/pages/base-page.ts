import { expect, Locator, Page } from "@playwright/test";

export abstract class BasePage {

  protected constructor(protected readonly page: Page) {}
  
  readonly campaignsMenuButton: Locator = this.page.getByRole("banner").getByRole("button", { name: "Campaigns" });
  readonly logOutButton: Locator = this.page.getByRole("button", { name: "Log Out" });
  readonly heading: Locator = this.page.locator("h1");

  async goToCampaigns() {
    await this.campaignsMenuButton.click();
  }

  async logOut() {
    await this.logOutButton.click();
  }

  async expectHeading(text: string | RegExp) {
    await expect(this.heading).toContainText(text);
  }


  
}
