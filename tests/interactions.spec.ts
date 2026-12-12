import { expect, test } from "@playwright/test";
import { ar } from "../src/content/ar";
import { en } from "../src/content/en";

for (const [locale, t] of [["en", en], ["ar", ar]] as const) {
  test.describe(locale, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`/${locale}`);
    });

    test("main navigation reaches every section, clear of the sticky header", async ({ page }) => {
      const nav = page.getByRole("banner").getByRole("navigation");
      for (const key of ["solutions", "services", "why", "process"] as const) {
        await nav.getByRole("link", { name: t.nav[key], exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`#${key}$`));
        await expect
          .poll(() => page.locator(`#${key}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)))
          .toBeLessThan(200);
        const heading = page.locator(`#${key}`).getByRole("heading", { level: 2 });
        await expect(heading).toBeInViewport();
        expect(await heading.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThan(72);
      }
    });

    test("a link to a section from outside lands on that section", async ({ page }) => {
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 844 });
        for (const key of ["contact", "process"]) {
          await page.goto("about:blank");
          await page.goto(`/${locale}#${key}`);
          await expect
            .poll(() => page.locator(`#${key}`).evaluate((el) => Math.abs(el.getBoundingClientRect().top)), { message: `${key} at ${width}` })
            .toBeLessThan(100);
        }
      }
    });

    test("the skip link is first and works", async ({ page, browserName }) => {
      const skip = page.getByRole("link", { name: t.a11y.skip });
      // Safari tabs to links only when the user turns that on in its settings.
      if (browserName === "webkit") await skip.focus();
      else await page.keyboard.press("Tab");
      await expect(skip).toBeFocused();
      await expect(skip).toBeInViewport();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#main$/);
    });

    test("choosing a service fills in the form", async ({ page }) => {
      await page.waitForLoadState("networkidle");
      for (const service of t.services.items) {
        await page.getByRole("link", { name: service.name, exact: true }).click();
        await expect(page).toHaveURL(/#contact$/);
        await expect(page.getByLabel(t.contact.form.service)).toHaveValue(service.id);
      }
      await page.locator("#services").getByRole("link", { name: t.nav.cta }).click();
      await expect(page.getByLabel(t.contact.form.service)).toHaveValue("unsure");
    });

    test("the work falls into order on its own, and the switch compares", async ({ page }) => {
      const before = page.getByRole("button", { name: t.solutions.before, exact: true });
      const after = page.getByRole("button", { name: t.solutions.after, exact: true });
      await expect(before).toHaveAttribute("aria-pressed", "true");
      await page.locator("#solutions ul").scrollIntoViewIfNeeded();
      await page.mouse.wheel(0, 300);
      await expect(after).toHaveAttribute("aria-pressed", "true");
      for (const item of t.solutions.items) await expect(page.getByText(item.after)).toBeVisible();
      await before.click();
      for (const item of t.solutions.items) {
        await expect(page.getByText(item.before)).toBeVisible();
        await expect(page.getByText(item.after)).toBeHidden();
      }
      // A visitor's own choice stays.
      await page.waitForTimeout(1500);
      await expect(before).toHaveAttribute("aria-pressed", "true");
    });

    test("the line carries each request through to a checked reply", async ({ page }) => {
      const why = page.locator("#why");
      for (const item of t.why.demo.scenarios) {
        const request = why.getByRole("button", { name: item.request, exact: true });
        await request.click();
        await expect(request).toHaveAttribute("aria-pressed", "true");
        await expect(why.getByText(t.why.demo.waiting)).toBeVisible();
        await expect(why.getByText(item.reply)).toBeVisible();
        await expect(why.getByText(item.after, { exact: true })).toBeVisible();
      }
      await expect(why.getByText(t.why.demo.label)).toBeVisible();
    });

    test("cutting the line holds the reply until the work is repaired and checked", async ({ page }) => {
      const why = page.locator("#why");
      const status = why.getByRole("status");
      const { reply } = t.why.demo.scenarios[0];
      const cut = why.getByRole("button", { name: t.why.demo.cut });
      await cut.focus();
      await page.keyboard.press("Enter");
      await expect(status).toHaveText(t.why.demo.messages.caught);
      await expect(why.getByText(reply)).toHaveCount(0);
      await expect(status).toHaveText(t.why.demo.messages.fixing);
      await expect(why.getByText(reply)).toBeVisible();
      await expect(status).toHaveText(t.why.demo.messages.done);
      // Choosing something else halfway starts cleanly.
      await cut.click();
      await page.waitForTimeout(600);
      await why.getByRole("button", { name: t.why.demo.scenarios[1].request, exact: true }).click();
      await expect(why.getByText(t.why.demo.scenarios[1].reply)).toBeVisible();
      await page.waitForTimeout(2500);
      await expect(status).toHaveText(t.why.demo.messages.done);
    });

    test("questions open from the keyboard", async ({ page }) => {
      const item = page.locator("#faq details").nth(2);
      await item.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(item.getByText(t.faq.items[2].a)).toBeVisible();
      await page.keyboard.press("Space");
      await expect(item.getByText(t.faq.items[2].a)).toBeHidden();
    });

    test("the language link switches the page", async ({ page }) => {
      await page.getByRole("banner").getByRole("link", { name: t.a11y.switchTo }).click();
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "ar" ? "en" : "ar");
    });

    test("the mobile menu opens, traps focus, closes and navigates", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      const opener = page.getByRole("button", { name: t.a11y.openMenu });
      const menu = page.getByRole("dialog");
      await opener.click();
      await expect(menu).toBeVisible();
      for (let i = 0; i < 14; i++) {
        await page.keyboard.press("Tab");
        expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest("dialog"))).toBe(true);
      }
      await page.keyboard.press("Escape");
      await expect(menu).toBeHidden();
      await expect(opener).toBeFocused();
      await opener.click();
      await menu.getByRole("link", { name: t.nav.process, exact: true }).click();
      await expect(menu).toBeHidden();
      await expect(page.locator("#process").getByRole("heading", { level: 2 })).toBeInViewport();
    });

    test("every link leads somewhere real", async ({ page, request }) => {
      const hrefs = await page.locator("a").evaluateAll((all) => [...new Set(all.map((a) => a.getAttribute("href")))]);
      for (const href of hrefs) {
        if (href?.startsWith("#")) await expect(page.locator(href), href).toHaveCount(1);
        else expect((await request.get(href!)).status(), href!).toBe(200);
      }
    });
  });
}

test("reduced motion shows finished states from the start", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator(".mosaic").getByText(en.hero.reply)).toHaveCSS("opacity", "1");
  await expect(page.getByRole("button", { name: en.solutions.after, exact: true })).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("the page is complete without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/en");
  for (const level of [1, 2]) {
    for (const heading of await page.getByRole("heading", { level }).all()) await expect(heading).toBeVisible();
  }
  for (const item of en.solutions.items) await expect(page.getByText(item.after)).toBeVisible();
  await context.close();
});

test("the page stays short", async () => {
  const words = (value: unknown): number =>
    typeof value === "string" ? value.split(/\s+/).length : value && typeof value === "object" ? Object.values(value).reduce((sum: number, v) => sum + words(v), 0) : 0;
  for (const t of [en, ar]) {
    const { title, lead, nextTitle, next } = t.contact;
    expect(words([t.hero, t.solutions, t.services, t.why, t.process, title, lead, nextTitle, next])).toBeLessThan(550);
  }
});

test("the root address follows the browser's language", async ({ request }) => {
  for (const [accept, path] of [["ar-SA,ar;q=0.9", "/ar"], ["en-GB", "/en"], ["fr", "/en"]]) {
    const response = await request.get("/", { headers: { "accept-language": accept }, maxRedirects: 0 });
    expect(response.headers().location).toContain(path);
  }
});

test("search engines get complete metadata", async ({ page, request }) => {
  for (const [locale, t] of [["en", en], ["ar", ar]] as const) {
    await page.goto(`/${locale}`);
    await expect(page).toHaveTitle(t.meta.title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/${locale}$`));
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect((await request.get(new URL(image!).pathname)).headers()["content-type"]).toBe("image/png");
    JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  }
  for (const path of ["/sitemap.xml", "/robots.txt", "/icon.svg", "/icon-48.png", "/icon-512.png", "/apple-icon.png", "/favicon.ico"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});
