import { test, expect } from "@playwright/test";
import { baseURL } from "../../playwright.config";
import { HomePage } from "./pages/home-page";
import { LoginPage } from "./pages/login-page";
import { USER_1, USER_2 } from "./test-data";

test.describe('Login tests', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        await page.goto(baseURL);
        const homePage = new HomePage(page);
        await homePage.clickSignIn();
        loginPage = new LoginPage(page);
    });

    test('test_validate_forgot_password', async ({ page }) => {
    const bug = "BUG: forgot password link has empty href";
    console.error(bug);
    test.fail(true, bug);
       await loginPage.clickForgotPasswordLink();
       await expect(page).not.toHaveURL(/\/login(\?.*)?$/);
    });

    for (const [name, user] of [["user1", USER_1], ["user2", USER_2]] as const) {
        test(`test_validate_login_successful_for_${name}`, async ({ page }) => {
            await loginPage.enterCredentials(user.username, user.password);
            await loginPage.clickSignInButton();
            await expect(page).toHaveURL(/\/customer\/campaigns/);
        });
    }

    test('test_validate_password_case_sensitivity', async ({ page }) => {
    const bug = "BUG: Password field is not case-sensitive";
    console.error(bug);
    test.fail(true, bug);
        await loginPage.enterCredentials(USER_1.username, 'test123');
        await loginPage.clickSignInButton();

        // Stays on login with the incorrect credentials error
        await loginPage.expectIncorrectCredentialsError();
        await expect(page).toHaveURL(/\/login/);

        // No session cookie issued
        const cookies = await page.context().cookies();
        expect(cookies.find((c) => c.name === "SESSION_TOKEN")).toBeUndefined();   
    });
});

