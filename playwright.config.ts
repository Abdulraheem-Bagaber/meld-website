import { defineConfig } from "@playwright/test";

/**
 * Runs against the production build, so build first: `npm run build && npm test`.
 * Two copies of the site start: one with no contact channel, and one that sends
 * inquiries to a local stand-in webhook. Nothing leaves this machine.
 */
export const UNCONFIGURED = "http://localhost:3101";
export const CONFIGURED = "http://localhost:3102";
export const WEBHOOK = "http://localhost:3103";

const none = { RESEND_API_KEY: "", CONTACT_FROM_EMAIL: "", CONTACT_TO_EMAIL: "", CONTACT_WEBHOOK_URL: "", CONTACT_WEBHOOK_SECRET: "" };

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 4,
  reporter: "list",
  timeout: 45_000,
  use: { baseURL: UNCONFIGURED, browserName: (process.env.BROWSER ?? "chromium") as "chromium" | "firefox" | "webkit" },
  webServer: [
    { command: "node tests/stand-in-webhook.mjs", url: `${WEBHOOK}/received`, reuseExistingServer: false },
    { command: "npx next start -p 3101", url: `${UNCONFIGURED}/en`, env: none, reuseExistingServer: false },
    {
      command: "npx next start -p 3102",
      url: `${CONFIGURED}/en`,
      env: { ...none, CONTACT_WEBHOOK_URL: `${WEBHOOK}/inquiry`, CONTACT_WEBHOOK_SECRET: "local-test-only" },
      reuseExistingServer: false,
    },
  ],
});
