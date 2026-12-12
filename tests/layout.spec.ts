import { expect, test } from "@playwright/test";

const widths = [1920, 1440, 1024, 768, 390, 320];

for (const locale of ["en", "ar"] as const) {
  for (const width of widths) {
    test(`${locale} at ${width}px fits the screen and loads cleanly`, async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
      page.on("pageerror", (e) => problems.push(e.message));
      page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));

      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}`);
      await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 700) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(40);
      }

      const layout = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const visible = (el: Element) => (el as HTMLElement).checkVisibility({ visibilityProperty: true });
        const name = (el: Element) => `${el.tagName} ${(el.textContent ?? "").trim().slice(0, 40)}`;
        const interactive = [...document.querySelectorAll("a, button, input, select, textarea, summary")].filter(
          (el) => visible(el) && !el.closest("[aria-hidden=true]") && !el.matches(".skip, [href='#main']"),
        );
        return {
          scroll: document.documentElement.scrollWidth - vw,
          outside: interactive.filter((el) => { const r = el.getBoundingClientRect(); return r.left < -1 || r.right > vw + 1; }).map(name),
          // WCAG 2.2 target size (minimum) is 24 by 24 CSS pixels.
          small: interactive.filter((el) => { const r = el.getBoundingClientRect(); return r.height < 24 || r.width < 24; }).map(name),
          clipped: [...document.querySelectorAll("h1, h2, h3, h4, p, button, a, label, dt, dd")]
            .filter((el) => visible(el) && !el.matches(".sr-only, .sr-only *") && !el.closest("[aria-hidden=true]"))
            // These carry decorative branches that reach out of the button on purpose.
            .filter((el) => !el.matches(".proof-request"))
            .filter((el) => el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).display !== "inline")
            .map(name),
        };
      });
      expect(layout).toEqual({ scroll: 0, outside: [], small: [], clipped: [] });
      expect(problems).toEqual([]);
    });
  }
}
