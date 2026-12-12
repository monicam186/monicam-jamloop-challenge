import dayjs from "dayjs";
import { CampaignDevices, CampaignPublishers } from "@/types/campaign";
import {
  TargetDemographyAges,
  TargetDemographyGenders,
} from "@/types/target-demography";
import type { CampaignFormData } from "./pages/campaign-form-page";

export interface TestUser {
  username: string;
  password: string;
}

export const USER_1: TestUser = { username: "1@test.com", password: "Test123" };
export const USER_2: TestUser = { username: "2@test.com", password: "Test123" };

export const USER_1_CAMPAIGN = { id: "1", name: "Campaign One" };
export const CREATE_CAMPAIGN_URL = "/customer/campaigns/create";

// The date pickers disallow past dates, so dates are relative to today.
const DATE_FORMAT = "MM/DD/YYYY";

export const NEW_CAMPAIGN: CampaignFormData = {
  name: "Playwright Campaign",
  budget: "5000",
  startDate: dayjs().add(1, "day").format(DATE_FORMAT),
  endDate: dayjs().add(30, "day").format(DATE_FORMAT),
  publishers: [CampaignPublishers.HULU, CampaignPublishers.ABC],
  devices: [CampaignDevices.CTV, CampaignDevices.WEB],
  gender: TargetDemographyGenders.FEMALE,
  ages: [TargetDemographyAges["20To35"], TargetDemographyAges["36To50"]],
  country: "United States",
  state: "California",
  city: "Los Angeles",
  zipCode: "90001",
};

export const EDITED_CAMPAIGN: CampaignFormData = {
  name: "Playwright Campaign Edited",
  budget: "3000",
  devices: [CampaignDevices.CTV, CampaignDevices.MOBILE], // Already includes CTV will be deselected in the edit form
  gender: TargetDemographyGenders.MALE,
  ages: [TargetDemographyAges["20To35"], TargetDemographyAges["36To50"], TargetDemographyAges["Over51"]], // Already present age groups will be deselected in the edit form
};