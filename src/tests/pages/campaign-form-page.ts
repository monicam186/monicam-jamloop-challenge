import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./base-page";

export interface CampaignFormData {
  name?: string;
  budget?: string;
  startDate?: string;
  endDate?: string;
  publishers?: string[];
  devices?: string[];
  gender?: string;
  ages?: string[];
  country?: string;
  state?: string;
  city?: string;
  zipCode?: string;
}

/** Shared form fields used by both the create and edit campaign pages. */
export abstract class CampaignFormPage extends BasePage {
  readonly nameInput = this.page.getByRole("textbox", { name: "Name" });
  readonly budgetInput = this.page.getByRole("textbox", { name: "Budget" });
  readonly startDateInput = this.page.getByRole("textbox", { name: "Start Date" });
  readonly endDateInput = this.page.getByRole("textbox", { name: "End Date" });
  readonly publishersInput = this.page.getByRole("combobox", { name: "Publishers" });
  readonly devicesInput = this.page.getByRole("combobox", { name: "Devices" });
  readonly genderInput = this.page.getByRole("combobox", { name: "Gender" });
  readonly agesInput = this.page.getByRole("combobox", { name: "Ages" });
  readonly countryInput = this.page.getByRole("textbox", { name: "Country" });
  readonly stateInput = this.page.getByRole("textbox", { name: "State" });
  readonly cityInput = this.page.getByRole("textbox", { name: "City" });
  readonly zipCodeInput = this.page.getByRole("textbox", { name: "Zip Code" });
  readonly demographicHeading = this.page.getByRole("heading", { name: "Demographic" });
  readonly geographyHeading = this.page.getByRole("heading", { name: "Geography" });
  readonly campaignDetailsHeading = this.page.getByRole("heading", { name: "Campaign Details" });

  protected constructor(page: Page) {
    super(page);
  }

  async expectFieldsVisible() {
    for (const field of [
      this.nameInput,
      this.budgetInput,
      this.startDateInput,
      this.endDateInput,
      this.publishersInput,
      this.devicesInput,
      this.genderInput,
      this.agesInput,
      this.countryInput,
      this.stateInput,
      this.cityInput,
      this.zipCodeInput,
      this.demographicHeading,
      this.geographyHeading,
      this.campaignDetailsHeading,
    ]) {
      await expect(field).toBeVisible();
    }
  }

  async selectMultiple(combobox: Locator, options: string[]) {
    await combobox.click();
    for (const option of options) {
      await this.page.getByRole("option", { name: option, exact: true }).click();
    }
    await this.page.keyboard.press("Escape");
  }

  async selectOne(combobox: Locator, option: string) {
    await combobox.click();
    await this.page.getByRole("option", { name: option, exact: true }).click();
  }

  async fill(data: CampaignFormData) {
    if (data.name !== undefined) await this.nameInput.fill(data.name);
    if (data.budget !== undefined) await this.budgetInput.fill(data.budget);
    if (data.startDate !== undefined) await this.startDateInput.fill(data.startDate);
    if (data.endDate !== undefined) await this.endDateInput.fill(data.endDate);
    if (data.publishers) await this.selectMultiple(this.publishersInput, data.publishers);
    if (data.devices) await this.selectMultiple(this.devicesInput, data.devices);
    if (data.gender) await this.selectOne(this.genderInput, data.gender);
    if (data.ages) await this.selectMultiple(this.agesInput, data.ages);
    if (data.country !== undefined) await this.countryInput.fill(data.country);
    if (data.state !== undefined) await this.stateInput.fill(data.state);
    if (data.city !== undefined) await this.cityInput.fill(data.city);
    if (data.zipCode !== undefined) await this.zipCodeInput.fill(data.zipCode);
  }
}
