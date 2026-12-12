import { test as setup, expect } from "@playwright/test";
import { authFile, baseURL } from "../../playwright.config";
import { HomePage } from "./pages/home-page";
import { LoginPage } from "./pages/login-page";
import { USER_1 } from "./test-data";

setup("authenticate", async ({ page }) => {
  await page.goto(baseURL);
  const homePage = new HomePage(page);
  await homePage.clickSignIn();

  const loginPage = new LoginPage(page);
  await loginPage.enterCredentials(USER_1.username, USER_1.password);
  await loginPage.clickSignInButton();
  await expect(page).toHaveURL(/\/customer\/campaigns/);

  await page.context().storageState({ path: authFile });
  
});
