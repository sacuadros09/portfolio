import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { actionsOpen, closedOnly, openOnly } from "./availability";

const slugs = ["batalla-naval-futbolera", "ai-research-agent", "fitmind-ai", "datalens-ai", "fragmented-identity"];

const copy = {
  en: { planned: "Planned", building: "In development", proposed: "Proposed stack", preview: /Quick preview ?: Batalla/, close: "Close", study: /Case study ?: AI Research/, back: "Back to projects", note: /nothing has been built yet/ },
  es: { planned: "Planeado", building: "En desarrollo", proposed: "Stack propuesto", preview: /Vista rápida ?: Batalla/, close: "Cerrar", study: /Caso de estudio ?: Agente/, back: "Volver a proyectos", note: /todavía no hay nada construido/ },
} as const;

const cards = (page: Page) => page.locator("#projects > ul > li > article");

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

for (const [locale, t] of Object.entries(copy)) {
  test.describe(locale, () => {
    test("shows five projects with honest statuses and no invented links", async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(cards(page)).toHaveCount(5);
      await expect(cards(page).first()).toContainText("Batalla Naval Futbolera");
      await expect(cards(page).getByText(t.planned, { exact: true }).filter({ visible: true })).toHaveCount(3);
      await expect(cards(page).getByText(t.building, { exact: true }).filter({ visible: true })).toHaveCount(2);
      await expect(page.getByRole("list", { name: t.proposed })).toHaveCount(3);
      // Every link stays on this site: no repository or demo exists yet.
      const hrefs = await page.locator("#projects a").evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
      expect(hrefs.filter((href) => !href.startsWith(`/${locale}/projects/`))).toEqual([]);
    });

    test("keeps every card visible with both actions closed", async ({ page }) => {
      test.skip(actionsOpen, closedOnly);
      await page.goto(`/${locale}`);
      await expect(cards(page)).toHaveCount(5);
      await expect(page.locator("#projects a")).toHaveCount(0);
      const closed = page.locator("#projects button[disabled]");
      await expect(closed).toHaveCount(10);
      await expect(closed.filter({ hasText: locale === "en" ? "Not available yet" : "Aún no disponible" })).toHaveCount(10);
      await expect(page.getByRole("dialog")).toHaveCount(0);
    });

    test("opens a preview and gives the focus back", async ({ page }) => {
      test.skip(!actionsOpen, openOnly);
      await page.goto(`/${locale}`);
      const opener = page.getByRole("button", { name: t.preview });
      const dialog = page.getByRole("dialog", { name: "Batalla Naval Futbolera" });

      await opener.click();
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(opener).toBeFocused();

      await opener.press("Enter");
      await dialog.getByRole("button", { name: t.close }).click();
      await expect(dialog).toBeHidden();
    });

    test("goes to a case study and back", async ({ page, isMobile }) => {
      test.skip(!actionsOpen, openOnly);
      await page.goto(`/${locale}`);
      await page.getByRole("link", { name: t.study }).click();
      await expect(page).toHaveURL(`/${locale}/projects/ai-research-agent`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByText(t.note)).toBeVisible();

      const nav = page.locator("header nav");
      if (!isMobile) await expect(nav.locator("ul a[aria-current]").first()).toHaveAttribute("href", `/${locale}#projects`);

      await page.getByRole("link", { name: t.back }).click();
      await expect(page).toHaveURL(`/${locale}#projects`);
      await expect(page.locator("#projects")).toBeInViewport();
    });
  });
}

test("every case study exists in both languages and fits the screen", async ({ page }) => {
  test.skip(!actionsOpen, openOnly);
  for (const locale of ["en", "es"]) {
    for (const slug of slugs) {
      const response = await page.goto(`/${locale}/projects/${slug}`);
      expect(response!.status(), `${locale}/${slug}`).toBe(200);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(extra, `${locale}/${slug}`).toBeLessThanOrEqual(0);
    }
  }
  expect((await page.goto("/en/projects/unknown"))!.status()).toBe(404);
});

test("while closed, no case study page exists", async ({ page }) => {
  test.skip(actionsOpen, closedOnly);
  for (const locale of ["en", "es"]) {
    for (const slug of slugs) expect((await page.goto(`/${locale}/projects/${slug}`))!.status(), `${locale}/${slug}`).toBe(404);
  }
});

test("the navbar follows the theme from the first paint", async ({ browser }) => {
  // Without JavaScript only the server markup counts: no bar waiting to be corrected.
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of ["/es", "/en"]) {
    await page.goto(path);
    await expect(page.locator("header nav")).not.toHaveAttribute("data-theme");
  }
  await context.close();
});

for (const theme of ["dark", "light"]) {
  test(`closed actions have no violations, ${theme} theme`, async ({ page }) => {
    test.skip(actionsOpen, closedOnly);
    await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
    for (const path of ["/en", "/es"]) {
      await page.goto(path);
      await page.locator("#projects").scrollIntoViewIfNeeded();
      await audit(page);
    }
  });

  test(`case studies and the preview have no violations, ${theme} theme`, async ({ page }) => {
    test.skip(!actionsOpen, openOnly);
    await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
    for (const slug of ["ai-research-agent", "fragmented-identity"]) {
      await page.goto(`/en/projects/${slug}`);
      await audit(page);
    }
    await page.goto("/es");
    await page.getByRole("button", { name: /Vista rápida ?: Batalla/ }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.waitForTimeout(300);
    await audit(page);
  });
}
