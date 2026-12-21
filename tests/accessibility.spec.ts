import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { ar } from "../src/content/ar";
import { en } from "../src/content/en";

const audit = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.any[0]?.message ?? ""}`).join(" | ")}`);
};

for (const [locale, t] of [["en", en], ["ar", ar]] as const) {
  for (const width of [1440, 390]) {
    test(`${locale} at ${width}px passes axe in every state`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}`);
      expect(await audit(page)).toEqual([]);

      await page.getByRole("button", { name: t.solutions.before, exact: true }).click();
      // Let the text finish fading in before measuring its contrast.
      await page.waitForTimeout(700);
      expect(await audit(page), "before").toEqual([]);
      await page.getByRole("button", { name: t.why.demo.cut }).click();
      await expect(page.locator("#why").getByRole("status")).toHaveText(t.why.demo.messages.caught);
      await page.waitForTimeout(300);
      expect(await audit(page), "cut line").toEqual([]);
      for (const summary of await page.locator("summary").all()) await summary.click();
      await page.getByRole("button", { name: t.contact.form.submit }).click();
      await expect(page.getByRole("alert").filter({ hasText: t.contact.form.errors.summary })).toBeFocused();
      expect(await audit(page), "opened answers and form errors").toEqual([]);

      if (width === 390) {
        await page.getByRole("button", { name: t.a11y.openMenu }).click();
        expect(await audit(page), "menu").toEqual([]);
      }
    });
  }
}

test("the 404 page passes axe", async ({ page }) => {
  const response = await page.goto("/en/nothing-here");
  expect(response?.status()).toBe(404);
  expect(await audit(page)).toEqual([]);
});
