import { defineConfig } from "@playwright/test";

/**
 * Playwright configuration.
 * Tests run against the production build through scripts/serve.mjs.
 * Run `npm run build` before `npm test`.
 *
 * By default the tests use the Chrome browser installed on the machine.
 * To use Playwright's bundled Chromium instead:
 *   npx playwright install chromium
 *   set PLAYWRIGHT_CHANNEL=chromium   (PowerShell: $env:PLAYWRIGHT_CHANNEL="chromium")
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
    channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "node scripts/serve.mjs 4173",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    {
      name: "desktop",
      use: { viewport: { width: 1440, height: 900 } },
    },
    {
      name: "mobile",
      use: {
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
});
