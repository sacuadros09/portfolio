import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/lab/design-system");
});

test("modal takes focus, closes and gives it back", async ({ page }) => {
  const opener = page.getByRole("button", { name: "Abrir modal" });
  const dialog = page.getByRole("dialog", { name: "Base de modal" });

  await opener.focus();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Cerrar" })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();

  await opener.click();
  await page.mouse.click(8, 8); // backdrop
  await expect(dialog).toBeHidden();

  await opener.click();
  await dialog.getByRole("button", { name: "Entendido" }).click();
  await expect(dialog).toBeHidden();
});

test("tooltip shows on focus and Escape dismisses it", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Con tooltip" });
  const tooltip = page.getByRole("tooltip", { includeHidden: true });
  await expect(tooltip).toBeHidden();

  await trigger.focus();
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toBeInViewport({ ratio: 1 });
  await expect(trigger).toHaveAccessibleDescription("Pista breve. Escape la oculta.");
  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
});

test("external links are safe and announced", async ({ page }) => {
  const link = page.getByRole("link", { name: /Enlace externo.*pestaña nueva/ });
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  await expect(link).toHaveAttribute("target", "_blank");
});

test("the approved glass scene still runs", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "headless WebGL is only dependable here");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/lab/fragmented-identity?ui=0");
  await expect(page.locator("[data-mode]")).toHaveAttribute("data-mode", "webgl");
});
