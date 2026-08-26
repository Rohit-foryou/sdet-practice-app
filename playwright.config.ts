import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  retries: process.env.CI ? 2 : 0,
  // Playwright starts the app automatically before running tests,
  // and shuts it down afterwards. This is also how CI runs it.
  webServer: {
    command: "npm start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
  projects: [
  { name: "setup", testMatch: /.*\.setup\.ts/ },
  {
    name: "chromium",
    use: { ...devices["Desktop Chrome"], storageState: "playwright/.auth/user.json" },
    dependencies: ["setup"],
  },
  {
    name: "firefox",
    use: { ...devices["Desktop Firefox"], storageState: "playwright/.auth/user.json" },
    dependencies: ["setup"],
  },
],
});
