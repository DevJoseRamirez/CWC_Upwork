import { defineConfig, devices } from "@playwright/test";

const PORT = 4321;

export default defineConfig({
  testDir: "./tests",
  reporter: "list",
  use: {
    baseURL: process.env.BASE_URL ?? `http://localhost:${PORT}`,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Starts the dev server unless one is already running (or BASE_URL is set).
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run dev",
        port: PORT,
        reuseExistingServer: true,
        timeout: 60_000,
      },
});
