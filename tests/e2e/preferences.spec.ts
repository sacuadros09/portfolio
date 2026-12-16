import { expect, test } from "@playwright/test";

test("language choice is remembered and keeps the section", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);

  await page.goto("/en#projects");
  await page.getByRole("link", { name: "es Español" }).click();
  await expect(page).toHaveURL(/\/es#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("link", { name: "es Español" })).toHaveAttribute("aria-current", "true");

  await page.goto("/");
  await expect(page).toHaveURL(/\/es$/);
});

test("a language click before React is active still keeps the section and remembers the choice", async ({ page, context }) => {
  // With the application scripts blocked React never activates: only the inline script can act.
  await page.route("**/_next/**/*.js", (route) => route.abort());
  await page.goto("/en#projects");
  await page.getByRole("link", { name: "es Español" }).click();
  await expect(page).toHaveURL(/\/es#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  expect((await context.cookies()).find((cookie) => cookie.name === "NEXT_LOCALE")?.value).toBe("es");

  // A case study keeps its page too.
  await page.goto("/es/projects/fitmind-ai");
  await page.getByRole("link", { name: "en English" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/fitmind-ai$/);
});

test("dark is the default, even on a light system", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("theme is saved, survives a language change and applies before React", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();

  await page.getByRole("link", { name: "es Español" }).click();
  await expect(page.getByRole("button", { name: "Cambiar a tema oscuro" })).toBeVisible();

  // With the application scripts blocked, only the inline one can set the theme.
  await page.route("**/_next/**/*.js", (route) => route.abort());
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("body")).toHaveCSS("color", "rgb(20, 23, 31)");
});

test("unknown addresses answer 404 in the right language", async ({ page }) => {
  const response = await page.goto("/es/no-existe");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeVisible();
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL(/\/es$/);

  expect((await page.goto("/fr"))?.status()).toBe(404);
});

test("the not-found page keeps the saved theme", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "light"));
  await page.goto("/es/no-existe");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
