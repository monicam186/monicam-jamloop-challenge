import { Page } from "@playwright/test";
import { CampaignFormPage } from "./campaign-form-page";

export class EditCampaignPage extends CampaignFormPage {
  readonly saveButton = this.page.getByRole("button", { name: "Save Campaign" });

  constructor(page: Page) {
    super(page);
  }

  async saveCampaign() {
    await this.saveButton.click();
  }
}
