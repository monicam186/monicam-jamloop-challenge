import { defineConfig, devices } from "@playwright/test";

export const baseURL = process.env.BASE_URL ?? "http://localhost:3000";
export const authFile = "playwright/.auth/user.json";

const preAuthSpecs = /(test-login|test-logout|test-homepage)\.spec\.ts/;

export default defineConfig({
  testDir: "./src/tests",
  fullyParallel: true,
  reporter: "html",
  updateSnapshots: "none",

  use: {
    baseURL,
    headless: !!process.env.CI,
    trace: "on-first-retry",
  },
  projects: [
    { name: "setup", testMatch: /auth\.setup\.ts/ },
    {
      name: "PostAuthentication",
      testMatch: /.*\.spec\.ts/,
      testIgnore: preAuthSpecs,
      use: { ...devices["Desktop Chrome"] },
      dependencies: ["setup"],
    },
    {
      name: "PreAuthentication",
      testMatch: preAuthSpecs,
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "pnpm dev",
    url: baseURL,
    reuseExistingServer: true,
  },
});
