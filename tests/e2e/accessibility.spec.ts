import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

for (const theme of ["dark", "light"]) {
  test.describe(`${theme} theme`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
      // Still pages: axe must not sample colours halfway through a transition.
      await page.emulateMedia({ reducedMotion: "reduce" });
    });

    for (const path of ["/en", "/es", "/es/no-existe", "/lab/design-system", "/lab/logos", "/lab/hero"]) {
      test(`no violations on ${path}`, async ({ page }) => {
        await page.goto(path);
        await audit(page);
      });
    }

    test("no violations with the menu or the modal open", async ({ page, isMobile }) => {
      if (isMobile) {
        await page.goto("/en");
        await page.getByRole("button", { name: "Open menu" }).click();
        await expect(page.getByRole("link", { name: "About" })).toBeVisible();
        await page.waitForTimeout(300); // fade in
        await audit(page);
      }
      await page.goto("/lab/design-system");
      await page.getByRole("button", { name: "Abrir modal" }).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.waitForTimeout(300);
      await audit(page);
    });
  });
}
