import { expect, test, type Page } from "@playwright/test";
import { CONFIGURED, UNCONFIGURED, WEBHOOK } from "../playwright.config";
import { ar } from "../src/content/ar";
import { en } from "../src/content/en";

type Form = typeof en.contact.form;

const inquiry = (company: string) => ({
  name: "Test Person",
  company,
  email: "test@example.com",
  service: "qa",
  message: "Please check that bookings really reach the calendar.",
});

async function fill(page: Page, t: Form, company: string) {
  const values = inquiry(company);
  await page.getByLabel(t.name).fill(values.name);
  await page.getByLabel(t.company).fill(values.company);
  await page.getByLabel(t.email).fill(values.email);
  await page.getByLabel(t.service).selectOption(values.service);
  await page.getByLabel(t.message).fill(values.message);
}

/** A separate address per test keeps the rate limit out of the other tests' way. */
const from = (ip: string) => ({ extraHTTPHeaders: { "x-forwarded-for": ip } });

for (const [n, [locale, full]] of ([["en", en], ["ar", ar]] as const).entries()) {
  const t = full.contact.form;
  const submit = (page: Page) => page.getByRole("button", { name: t.submit }).click();

  test.describe(locale, () => {
    test.use(from(`10.0.${n}.1`));

    test("says plainly that nothing was sent when no channel is configured", async ({ page }) => {
      await page.goto(`${UNCONFIGURED}/${locale}`);
      await fill(page, t, "Acme");
      await submit(page);
      await expect(page.getByText(t.failure.unconfigured)).toBeFocused();
      await expect(page.getByText(t.success.title)).toHaveCount(0);
      await expect(page.getByLabel(t.message)).toHaveValue(inquiry("Acme").message);
    });

    test("keeps what was typed before the scripts arrived", async ({ page }) => {
      let release = () => {};
      const held = new Promise<void>((resolve) => (release = resolve));
      await page.route("**/_next/static/chunks/*.js", async (route) => {
        await held;
        await route.continue();
      });
      await page.goto(`${UNCONFIGURED}/${locale}`, { waitUntil: "commit" });
      await fill(page, t, "Early Bird");
      release();
      await page.waitForLoadState("load");
      await page.waitForTimeout(500);
      await submit(page);
      await expect(page.getByText(t.failure.unconfigured)).toBeFocused();
      await expect(page.getByLabel(t.company)).toHaveValue("Early Bird");
    });

    test("explains mistakes and clears them as they are fixed", async ({ page }) => {
      await page.goto(`${UNCONFIGURED}/${locale}`);
      await submit(page);
      const summary = page.getByRole("alert").filter({ hasText: t.errors.summary });
      await expect(summary).toBeFocused();
      await expect(summary.getByRole("link")).toHaveCount(5);
      await summary.getByRole("link", { name: t.errors.email }).click();
      const email = page.getByLabel(t.email);
      await expect(email).toBeFocused();
      await expect(email).toHaveAttribute("aria-invalid", "true");
      await email.fill("not-an-email");
      await expect(page.locator("#inquiry-email-error")).toHaveText(t.errors.email);
      await email.fill("test@example.com");
      await expect(page.locator("#inquiry-email-error")).toHaveCount(0);
    });

    test("delivers the inquiry, then confirms it", async ({ page, request }) => {
      const company = `Delivered ${locale}`;
      await page.goto(`${CONFIGURED}/${locale}`);
      await fill(page, t, company);
      await page.route("**/api/contact", async (route) => {
        await new Promise((r) => setTimeout(r, 400));
        await route.continue();
      });
      await submit(page);
      await expect(page.getByRole("button", { name: t.sending })).toHaveAttribute("aria-disabled", "true");
      await expect(page.getByRole("heading", { name: t.success.title })).toBeVisible();
      const received = await (await request.get(`${WEBHOOK}/received`)).json();
      const mine = received.filter((r: { body: { company: string } }) => r.body.company === company);
      expect(mine).toHaveLength(1);
      expect(mine[0].authorization).toBe("Bearer local-test-only");
      expect(mine[0].body).toMatchObject({ ...inquiry(company), locale });
    });

    test("keeps the text when delivery fails", async ({ page }) => {
      await page.goto(`${CONFIGURED}/${locale}`);
      await fill(page, t, "Broken Pipe");
      await submit(page);
      await expect(page.getByText(t.failure.generic)).toBeFocused();
      await expect(page.getByLabel(t.company)).toHaveValue("Broken Pipe");
    });
  });
}

test.describe("the endpoint", () => {
  const url = `${CONFIGURED}/api/contact`;

  test("rejects bad input, bots and other origins", async ({ request }) => {
    const headers = { "x-forwarded-for": "10.0.9.1" };
    expect((await request.post(url, { headers, data: { ...inquiry("A"), email: "x" } })).status()).toBe(422);
    expect((await request.post(url, { headers, data: { ...inquiry("Bot Co"), company_fax: "1" } })).status()).toBe(400);
    expect((await request.post(url, { headers: { ...headers, origin: "https://elsewhere.example" }, data: inquiry("Other Co") })).status()).toBe(403);
    expect((await request.post(url, { headers, data: { ...inquiry("Big Co"), message: "x".repeat(30_000) } })).status()).toBe(413);
    expect((await request.post(url, { headers, data: "[1" })).status()).toBe(400);
    expect((await request.get(url)).status()).toBe(405);
  });

  test("slows down repeated submissions", async ({ request }) => {
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      statuses.push((await request.post(url, { headers: { "x-forwarded-for": "10.0.9.2" }, data: inquiry("Repeat Co") })).status());
    }
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
  });
});
