import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./base-page";

export class CampaignsPage extends BasePage {
  readonly createCampaignButton = this.page.getByRole("button", { name: "Create Campaign" });
  readonly table = this.page.getByRole("table", { name: "Campaigns Table" });

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.page.goto("/customer/campaigns");
  }

  async expectLoaded() {
    await expect(this.createCampaignButton).toBeVisible();
    await expect(this.table).toBeVisible();
  }

  campaignLink(name: string): Locator {
    return this.table.getByRole("link", { name });
  }

  async openCampaign(name: string) {
    await this.campaignLink(name).click();
  }

  async clickCreateCampaignButton() {
    await this.createCampaignButton.click();
  } 
}
