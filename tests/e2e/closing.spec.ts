import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { profile } from "../../src/content/profile";

const copy = {
  en: { learning: "Learning now", ai: "AI & Machine Learning", about: "About", top: "Back to top", email: "Send an email", cv: "Download CV", newTab: "opens in a new tab" },
  es: { learning: "Aprendiendo ahora", ai: "IA y Machine Learning", about: "Sobre mí", top: "Volver arriba", email: "Escríbeme", cv: "Descargar CV", newTab: "se abre en una pestaña nueva" },
} as const;

const mark = (page: Page) => page.locator("#contact svg.assembly");

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
}

for (const [locale, t] of Object.entries(copy)) {
  test.describe(locale, () => {
    test("groups the stack and tells apart what is being learned", async ({ page }) => {
      await page.goto(`/${locale}`);
      const stack = page.locator("#stack");
      await expect(stack.getByRole("heading", { level: 3 })).toHaveCount(6);
      const learning = stack.getByRole("list", { name: `${t.ai}: ${t.learning}` });
      await expect(learning.getByRole("listitem")).toHaveCount(4);
      await expect(learning).toContainText("Deep Learning");
      await expect(stack.getByRole("list", { name: t.ai, exact: true })).not.toContainText("Deep Learning");
      await expect(stack).not.toContainText(/LangGraph|FastAPI|%/);
    });

    test("tells the story without a photograph or private data", async ({ page }) => {
      await page.goto(`/${locale}`);
      const about = page.locator("#about");
      await expect(about.getByRole("heading", { level: 2, name: t.about })).toBeVisible();
      await expect(about).toContainText("Universidad Icesi");
      await expect(about).toContainText("Anyone AI");
      await expect(about.locator("img")).toHaveCount(0);
      // Two short paragraphs and three cards; the removed pieces stay out.
      await expect(about.locator("div.max-w-2xl > p")).toHaveCount(2);
      await expect(about).not.toContainText(/Design first|Primero el diseño|What design adds|Lo que aporta el diseño|Off screen|Fuera de la pantalla|Batalla Naval/);
      await expect(about.getByRole("heading", { level: 3 })).toHaveCount(3);
      expect(await page.content()).not.toMatch(/\+57|315 ?244/);
    });

    test("closes with the approved channels in Contact and a minimal footer", async ({ page }) => {
      await page.goto(`/${locale}`);
      const contact = page.locator("#contact");
      await expect(contact.getByText(/being confirmed|por confirmar/)).toHaveCount(0);
      await expect(contact.getByRole("link")).toHaveCount(4);
      await expect(contact.getByRole("link", { name: t.email })).toHaveAttribute("href", `mailto:${profile.links.email}`);
      await expect(contact.getByRole("link", { name: `GitHub (${t.newTab})` })).toHaveAttribute("href", profile.links.github!);
      await expect(contact.getByRole("link", { name: `LinkedIn (${t.newTab})` })).toHaveAttribute("href", profile.links.linkedin!);
      await expect(contact.getByRole("link", { name: t.cv })).toHaveAttribute("href", profile.cv[locale as "en" | "es"]!);
      const footer = page.getByRole("contentinfo");
      // The footer is minimal: no professional links, only the way back up.
      await expect(footer.getByRole("link")).toHaveCount(1);
      await expect(footer.locator("a[href^='http'], a[href^='mailto'], a[download]")).toHaveCount(0);
      const pdf = await page.request.get(profile.cv[locale as "en" | "es"]!);
      expect(pdf.ok()).toBe(true);
      expect(pdf.headers()["content-type"]).toContain("pdf");
      await page.getByRole("contentinfo").getByRole("link", { name: t.top }).click();
      await expect(page.locator("main")).toBeFocused();
    });

    test("offers every approved channel once there is one", async ({ page }) => {
      await page.goto(`/lab/contact?lang=${locale}`);
      const contact = page.locator("#contact");
      await expect(contact.getByRole("link", { name: t.email })).toHaveAttribute("href", "mailto:demo@example.com");
      await expect(contact.getByRole("link", { name: `GitHub (${t.newTab})` })).toHaveAttribute("rel", "noopener noreferrer");
      await expect(contact.getByRole("link", { name: t.cv })).toHaveAttribute("download", "");
      await expect(page.getByRole("contentinfo").getByRole("link")).toHaveCount(1);
      await audit(page);
    });
  });
}

test("the mark gathers when it comes into view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  await expect(mark(page)).toHaveAttribute("data-state", "scattered");
  await mark(page).scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelector("#contact svg.assembly")!.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(mark(page)).toHaveAttribute("data-state", "assembled");
});

test("the mark is already whole with reduced motion or without scripts", async ({ page, browser }) => {
  await page.goto("/en");
  await expect(mark(page)).toHaveAttribute("data-state", "assembled");

  const context = await browser.newContext({ javaScriptEnabled: false });
  const still = await context.newPage();
  await still.goto("/en");
  await expect(mark(still)).toHaveAttribute("data-state", "assembled");
  await context.close();
});

test("case studies share the footer", async ({ page }) => {
  await page.goto("/es/projects/fitmind-ai");
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("Santiago Cuadros Mateus");
  await expect(footer).toContainText(String(new Date().getFullYear()));
  await expect(footer.getByRole("link")).toHaveCount(1);
  await expect(footer.locator("a[href^='http'], a[href^='mailto'], a[download]")).toHaveCount(0);
});
