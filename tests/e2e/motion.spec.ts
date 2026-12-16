import { actionsOpen, openOnly } from "./availability";
import { expect, test, type Page } from "@playwright/test";

const still = (page: Page) => page.emulateMedia({ reducedMotion: "reduce" });
const moving = (page: Page) => page.emulateMedia({ reducedMotion: "no-preference" });

const centre = (page: Page, selector: string, index: number) =>
  page.evaluate(
    ([target, i]) => document.querySelectorAll(target as string)[i as number]!.scrollIntoView({ block: "center", behavior: "instant" }),
    [selector, index] as const,
  );

/** Remembers, in the new page, whether the browser brought it in with a view transition. */
async function watchTransitions(page: Page) {
  await page.addInitScript(() => {
    addEventListener("pagereveal", (event) => {
      const revealed = event as Event & { viewTransition: unknown };
      document.documentElement.dataset.transition = String(!!revealed.viewTransition);
    });
  });
}

test("everything revealed on scroll ends up fully visible", async ({ page }) => {
  await moving(page);
  await page.goto("/en");
  const count = await page.locator(".reveal").count();
  expect(count).toBeGreaterThan(15);
  for (let i = 0; i < count; i++) {
    await centre(page, ".reveal", i);
    await expect(page.locator(".reveal").nth(i), `reveal ${i}`).toHaveCSS("opacity", "1");
  }
});

test("a control reached with the keyboard is never half faded", async ({ page }) => {
  test.skip(!actionsOpen, openOnly); // the cards' links are closed for now
  await moving(page);
  await page.goto("/en");
  const card = page.locator("#projects li.reveal").nth(1);
  await card.getByRole("link").first().focus();
  await expect(card).toHaveCSS("opacity", "1");
});

test("a press on a half revealed card still clicks", async ({ page, isMobile }) => {
  test.skip(!actionsOpen, openOnly);
  await moving(page);
  await page.goto("/en");
  const card = page.locator("#projects li.reveal").first();
  const link = card.getByRole("link", { name: /Case study/ });
  // Scroll so the link sits low in the screen while its card is still arriving.
  await link.evaluate((element) => {
    const bottom = element.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({ top: bottom - window.innerHeight + 4, behavior: "instant" });
  });
  const box = (await link.boundingBox())!;
  const at = [box.x + box.width / 2, box.y + box.height / 2] as const;

  if (isMobile) await page.touchscreen.tap(...at);
  else await page.mouse.click(...at);
  await expect(page).toHaveURL(/batalla-naval-futbolera$/);
});

test("reduced motion keeps every effect still", async ({ page }) => {
  await still(page);
  await watchTransitions(page);
  await page.goto("/en");
  for (const item of await page.locator(".reveal").all()) await expect(item).toHaveCSS("opacity", "1");
  await expect(page.locator(".shards i").first()).toHaveCSS("animation-name", "none");

  if (actionsOpen) {
    await page.goto("/en/projects/fitmind-ai");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("html")).not.toHaveAttribute("data-transition", "true");
  }
});

test("case studies open with a transition, without duplicated names", async ({ page, browserName }) => {
  test.skip(!actionsOpen, openOnly);
  await moving(page);
  await watchTransitions(page);
  await page.goto("/en");

  // Two elements sharing a name make the browser drop the whole transition.
  const names = await page.evaluate(() =>
    [...document.querySelectorAll("*")]
      .map((element) => getComputedStyle(element).viewTransitionName)
      .filter((name) => name && name !== "none"),
  );
  if (browserName !== "firefox") expect(names.length).toBeGreaterThan(5);
  expect(new Set(names).size).toBe(names.length);

  await page.getByRole("link", { name: /Case study ?: Batalla/ }).click();
  await expect(page).toHaveURL(/batalla-naval-futbolera$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  if (browserName === "chromium") await expect(page.locator("html")).toHaveAttribute("data-transition", "true");

  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page.locator("#projects")).toBeInViewport();
});

test("cards catch the light of a mouse, and nothing happens on touch", async ({ page, isMobile }) => {
  await moving(page);
  await page.goto("/en");
  await centre(page, "#projects article", 1);
  const card = page.locator("#projects article").nth(1);
  const light = () => card.evaluate((element) => element.style.getPropertyValue("--mx"));

  if (isMobile) {
    await card.tap({ position: { x: 20, y: 20 } });
    expect(await light()).toBe("");
    await expect(card).toHaveAttribute("data-light");
  } else {
    await card.hover({ position: { x: 60, y: 60 } });
    await card.hover({ position: { x: 90, y: 90 } });
    await expect.poll(light).toMatch(/px$/);
  }
});

for (const [locale, button, words] of [
  ["en", "Reassemble the mark", "Loss: 0.00. Identity converged."],
  ["es", "Volver a ensamblar la marca", "Pérdida: 0,00. Identidad convergida."],
] as const) {
  test(`the closing mark can be taken apart again, ${locale}`, async ({ page }) => {
    await moving(page);
    await page.goto(`/${locale}`);
    const mark = page.getByRole("button", { name: button });
    const status = page.locator("#contact [role=status]");
    await centre(page, "#contact button", 0);
    await expect(status).toHaveText("");
    for (let i = 0; i < 3; i++) await mark.press("Enter");
    await expect(status).toHaveText(words);
    await expect(page.locator("#contact svg.assembly")).toHaveAttribute("data-state", "assembled");
  });
}

test("with reduced motion the mark stays whole", async ({ page }) => {
  await still(page);
  await page.goto("/en");
  const mark = page.getByRole("button", { name: "Reassemble the mark" });
  await mark.click();
  await expect(page.locator("#contact svg.assembly")).toHaveAttribute("data-state", "assembled");
});

test("the console note is written once per visit", async ({ page }) => {
  const notes: string[] = [];
  page.on("console", (message) => message.text().includes("taken apart") && notes.push(message.text()));
  await page.goto("/en");
  await expect.poll(() => notes.length).toBe(1);
  await page.goto("/en/projects/fitmind-ai");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForLoadState("networkidle");
  expect(notes).toHaveLength(1);
});
