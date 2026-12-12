import { test, expect } from "@playwright/test";
import { baseURL } from "../../playwright.config";

test.describe('Homepage tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(baseURL);
    
    });

    test('test_validate_homepage', async ({ page }) => {
        await expect(page).toHaveScreenshot("homepage.png");
    });
});
