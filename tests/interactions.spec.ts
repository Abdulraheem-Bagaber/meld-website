import { expect, test } from "@playwright/test";
import { ar } from "../src/content/ar";
import { en } from "../src/content/en";

for (const [locale, t] of [["en", en], ["ar", ar]] as const) {
  const forward = locale === "ar" ? "ArrowLeft" : "ArrowRight";

  test.describe(locale, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`/${locale}`);
    });

    test("main navigation reaches every section, clear of the sticky header", async ({ page }) => {
      const nav = page.getByRole("banner").getByRole("navigation");
      for (const key of ["services", "solutions", "process", "qa", "faq", "contact"] as const) {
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
      const service = t.services.items[3];
      await page.locator(`#service-${service.id}`).click();
      await expect(page.locator(`#service-${service.id}`)).toHaveAttribute("aria-expanded", "true");
      await page.locator(`#service-panel-${service.id}`).getByRole("link", { name: t.services.cta }).click();
      await expect(page.getByLabel(t.contact.form.service)).toHaveValue(service.id);
    });

    test("the quality check tells three different stories", async ({ page }) => {
      const status = page.locator("#qa-panel").getByRole("status");
      await page.locator("#qa").scrollIntoViewIfNeeded();
      await page.locator("#qa-tab-" + t.qa.scenarios[0].id).focus();
      for (const [i, scenario] of t.qa.scenarios.entries()) {
        if (i > 0) await page.keyboard.press(forward);
        const tab = page.locator(`#qa-tab-${scenario.id}`);
        await expect(tab).toBeFocused();
        await expect(tab).toHaveAttribute("aria-selected", "true");
        await expect(status.getByText(scenario.verdict)).toBeVisible();
        await expect(status.locator("[aria-hidden=false]")).toHaveCSS("opacity", "1", { timeout: 9000 });
      }
      await expect(page.getByText(t.qa.disclaimer)).toBeVisible();
    });

    test("department tabs follow the arrow keys in reading direction", async ({ page }) => {
      const tabs = page.getByRole("tablist", { name: t.solutions.tablist }).getByRole("tab");
      await tabs.first().click();
      for (let i = 1; i < t.solutions.departments.length; i++) {
        await page.keyboard.press(forward);
        await expect(tabs.nth(i)).toBeFocused();
        await expect(page.getByText(t.solutions.departments[i].benefit)).toBeVisible();
      }
      await page.keyboard.press("Home");
      await expect(tabs.first()).toBeFocused();
      await page.keyboard.press("End");
      await expect(tabs.last()).toBeFocused();
    });

    test("every integration explains itself", async ({ page }) => {
      for (const system of t.integrations.systems) {
        const button = page.getByRole("button", { name: system.name, exact: true });
        await button.click();
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(page.getByRole("status").filter({ hasText: system.text })).toBeVisible();
      }
    });

    test("process scopes mark the stages they cover", async ({ page }) => {
      for (const scope of t.process.scopes) {
        await page.getByRole("button", { name: scope.name, exact: true }).click();
        await expect(page.locator("#process h3", { hasText: `(${t.process.included})` })).toHaveCount(scope.stages.length);
      }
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

test("reduced motion shows finished states and no replay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.getByRole("button", { name: en.hero.diagram.replay })).toHaveCount(0);
  await expect(page.getByRole("button", { name: en.qa.replay })).toHaveCount(0);
  await expect(page.locator("#qa-panel").getByRole("status").locator("[aria-hidden=false]")).toHaveCSS("opacity", "1");
});

test("the page is complete without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/en");
  for (const { level } of [{ level: 1 }, { level: 2 }]) {
    for (const heading of await page.getByRole("heading", { level }).all()) await expect(heading).toHaveCSS("opacity", "1");
  }
  await expect(page.getByText(en.qa.scenarios[0].verdict)).toBeVisible();
  await context.close();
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
