import { test, expect, Page } from "@playwright/test";
import { authFile } from "../../playwright.config";

import { CampaignsPage } from "./pages/campaigns-page";
import { USER_1_CAMPAIGN } from "./test-data";
const USER_2_CAMPAIGN = { id: "3", name: "Campaign Three" };

const nameField = (page: Page) =>
  page.getByRole("textbox", { name: "Name", exact: true });


test.describe("Campaign access control tests", () => {
  test.use({ storageState: authFile });

  test("test_user_can_view_own_campaign", async ({ page }) => {
    const res = await page.goto(`/customer/campaigns/${USER_1_CAMPAIGN.id}`);
    expect(res?.status()).toBe(200);
    await expect(nameField(page)).toHaveValue(USER_1_CAMPAIGN.name);
  });


  test("test_user_cannot_view_others_campaign", async ({ page }) => {
    const bug = "BUG: Unauthorized access to user's campaign is not properly restricted";
    console.error(bug);
    test.fail(true, bug);
    const res = await page.goto(`/customer/campaigns/${USER_2_CAMPAIGN.id}`);
    expect(res?.status()).toBe(404); // or 403 depending on the fix
    await expect(nameField(page)).toHaveCount(0);
    await expect(page.getByText(USER_2_CAMPAIGN.name)).toHaveCount(0);
  });


   test("test_unknown_campaign_id_redirects_to_404", async ({ page }) => {  
    const bug = "BUG: Unknown campaign ID does not redirect to 404";
    console.error(bug);
    test.fail(true, bug);
    const res = await page.goto("/customer/campaigns/does-not-exist");
    expect(res?.status()).toBe(404);
    });
});
