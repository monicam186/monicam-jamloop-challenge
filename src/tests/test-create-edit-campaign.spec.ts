import { test, expect } from "@playwright/test";
import { authFile } from "../../playwright.config";
import { CampaignsPage } from "./pages/campaigns-page";
import { CreateCampaignPage } from "./pages/create-campaign-page";
import { EditCampaignPage } from "./pages/edit-campaign-page";
import { NEW_CAMPAIGN, EDITED_CAMPAIGN } from "./test-data";

test.describe('Create campaign tests', () => {
    test.describe.configure({ mode: 'serial' });
    test.use({ storageState: authFile });

    test('test_open_create_campaign_form', async ({ page }) => {
        const campaignsPage = new CampaignsPage(page);
        await campaignsPage.goto();
        await campaignsPage.expectLoaded();
        await campaignsPage.clickCreateCampaignButton();

        await expect(page).toHaveURL(/\/customer\/campaigns\/create/);
        const createCampaignPage = new CreateCampaignPage(page);
        await createCampaignPage.expectHeading("Create a new campaign");
        await createCampaignPage.expectFieldsVisible();

        await createCampaignPage.fill(NEW_CAMPAIGN);
        await createCampaignPage.clickCreateCampaign();

        await expect(page).toHaveURL(/\/customer\/campaigns$/);
        await expect(campaignsPage.campaignLink(NEW_CAMPAIGN.name!)).toBeVisible();
    });

    test('test_create_campaign', async ({ page }) => {
        const createCampaignPage = new CreateCampaignPage(page);
        await createCampaignPage.goto();
        await createCampaignPage.goToCampaigns();
        await expect(page).toHaveURL(/\/customer\/campaigns$/);
        const campaignsPage = new CampaignsPage(page);
        await campaignsPage.expectLoaded();
    });

    test.fixme('test_edit_campaign', async ({ page }) => {
        const bug = "BUG: Edit campaign form does not save Device changes";
        console.error(bug);
        test.fail(true, bug);
        const campaignsPage = new CampaignsPage(page);
        await campaignsPage.goto();
        await campaignsPage.expectLoaded();
        await campaignsPage.campaignLink(NEW_CAMPAIGN.name!).click();

        const editCampaignPage = new EditCampaignPage(page);
        await editCampaignPage.fill(EDITED_CAMPAIGN);
        await editCampaignPage.saveCampaign();

        await expect(page).toHaveURL(/\/customer\/campaigns$/);
        await expect(campaignsPage.campaignLink(EDITED_CAMPAIGN.name!)).toBeVisible();
    });
});
