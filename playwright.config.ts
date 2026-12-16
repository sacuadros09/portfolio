import { defineConfig, devices } from "@playwright/test";

// Runs against a production build with the labs enabled, so it can test the showcase.
const url = "http://localhost:3100";

// Windows application control can block the unsigned WebKit libraries, so it is
// opt-in there (E2E_WEBKIT=1) and always on elsewhere.
const webkit = process.platform !== "win32" || process.env.E2E_WEBKIT === "1";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // More than two heavy browsers at once times out on a 16 GB laptop.
  workers: 2,
  reporter: "list",
  // Headless browsers paint the WebGL scene on the CPU, which starves parallel
  // tests. They get reduced motion; the tests about motion switch it back on.
  use: { baseURL: url, trace: "retain-on-failure", contextOptions: { reducedMotion: "reduce" } },
  webServer: {
    command: "npm run build && npm run start -- -p 3100",
    url: `${url}/en`,
    env: { ENABLE_LAB: "1", NEXT_TELEMETRY_DISABLED: "1", ENABLE_ALL_PROJECT_ACTIONS: process.env.ENABLE_ALL_PROJECT_ACTIONS ?? "" },
    reuseExistingServer: false,
    timeout: 240_000,
  },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    // The first pages of a cold Firefox can take over half a minute on Windows.
    { name: "firefox", use: devices["Desktop Firefox"], timeout: 90_000 },
    ...(webkit ? [{ name: "webkit", use: devices["Desktop Safari"] }] : []),
    { name: "mobile", use: devices["Pixel 7"] },
  ],
});
