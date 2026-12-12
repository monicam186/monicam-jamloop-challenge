import { Page } from "@playwright/test";
import { CampaignFormPage } from "./campaign-form-page";

export class CreateCampaignPage extends CampaignFormPage {
  readonly createButton = this.page.getByRole("button", { name: "Create Campaign" });

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.page.goto("/customer/campaigns/create");
  }

  async clickCreateCampaign() {
    await this.createButton.click();
  }
  
}
