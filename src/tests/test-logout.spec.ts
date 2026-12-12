import { test, expect } from "@playwright/test";
import { baseURL } from "../../playwright.config";
import { HomePage } from "./pages/home-page";
import { LoginPage } from "./pages/login-page";
import { USER_1, USER_1_CAMPAIGN, CREATE_CAMPAIGN_URL } from "./test-data";

test.describe('Logout tests', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto(baseURL);
            const homePage = new HomePage(page);
            await homePage.clickSignIn();
            const loginPage = new LoginPage(page);
            await loginPage.enterCredentials(USER_1.username, 'test123');
            await loginPage.clickSignInButton();
        });

    test('test_validate_logout', async ({ page }) => {
        await expect
            .poll(async () => (await page.context().cookies()).some((c) => c.name === "SESSION_TOKEN"), {
                message: "SESSION_TOKEN cookie should be set after login",
                timeout: 10_000,
            })
            .toBe(true);

        const homePage = new HomePage(page);
        await homePage.logOut();
        await homePage.expectSignInButton();
        const cookies = await page.context().cookies();
        expect(cookies.find((c) => c.name === "SESSION_TOKEN")).toBeUndefined(); 
    });

  test("test_logged_out_user_is_redirected_to_login", async ({ page }) => {
    const bug = "BUG: Unauthenticated access does not redirect to login. Campaign Details readable after logout";
    console.error(bug);
    test.fail(true, bug);
    const homePage = new HomePage(page);
    await homePage.logOut();
    await page.goto(`/customer/campaigns/${USER_1_CAMPAIGN.id}`);
    await expect(page).toHaveURL(/\/login/);

    await page.goto(CREATE_CAMPAIGN_URL);
    await expect(page).toHaveURL(/\/login/);
  });

});

