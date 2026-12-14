import { expect, test, type Page } from "@playwright/test";

const labels = ["Home", "Experience", "Projects", "Tech Stack", "About", "Contact"];
const ids = ["home", "experience", "projects", "stack", "about", "contact"];

const nav = (page: Page) => page.getByRole("navigation", { name: "Main" });
const menuButton = (page: Page) => nav(page).getByRole("button", { name: /menu/i });

test("every link reaches its section and marks it", async ({ page, isMobile }) => {
  await page.goto("/en");
  for (const i of [1, 2, 3, 4, 5, 0]) {
    if (isMobile) await menuButton(page).click();
    await nav(page).getByRole("link", { name: labels[i], exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${ids[i]}$`));
    await expect(page.locator(`#${ids[i]}`)).toBeInViewport();
    if (isMobile) await menuButton(page).click();
    await expect(nav(page).getByRole("link", { name: labels[i], exact: true })).toHaveAttribute(
      "aria-current",
      "location",
    );
    if (isMobile) await menuButton(page).click();
  }
});

test("mobile menu opens and closes accessibly", async ({ page, isMobile }) => {
  test.skip(!isMobile, "only on small screens");
  await page.goto("/en");
  const button = menuButton(page);
  const about = nav(page).getByRole("link", { name: "About" });
  await expect(about).toBeHidden();

  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(about).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(about).toBeHidden();
  await expect(button).toBeFocused();

  await button.click();
  await page.mouse.click(20, 700);
  await expect(about).toBeHidden();

  await button.click();
  await about.click();
  await expect(about).toBeHidden();
  await expect(page).toHaveURL(/#about$/);
});

test("keyboard users can skip to the content and reach every control", async ({ page, browserName, isMobile }) => {
  // WebKit only tabs to links with a system preference, so it cannot be tested here.
  test.skip(browserName === "webkit" || isMobile, "hardware keyboard on desktop");
  await page.goto("/en");

  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  await page.goto("/en");
  const stops = [
    skip,
    page.getByRole("link", { name: "Santiago Cuadros" }),
    ...labels.map((name) => nav(page).getByRole("link", { name, exact: true })),
    page.getByRole("link", { name: "en English" }),
    page.getByRole("link", { name: "es Español" }),
    page.getByRole("button", { name: "Switch to light theme" }),
  ];
  for (const stop of stops) {
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
  }
});

test("the navbar and the favicon share the personal mark", async ({ page, request }) => {
  await page.goto("/en");
  const brand = nav(page).getByRole("link", { name: "Santiago Cuadros" });
  const shape = await brand.locator("svg path").first().getAttribute("d");

  const href = await page.locator('link[rel="icon"]').getAttribute("href");
  const icon = await request.get(href!);
  expect(icon.headers()["content-type"]).toContain("image/svg+xml");
  expect(await icon.text()).toContain(shape!);
});

const marked = (page: Page) => page.locator("header nav ul a[aria-current]").first();

test("a direct link to a section marks that section", async ({ page }) => {
  await page.goto("/en#experience");
  await expect(marked(page)).toHaveText("Experience");
});

test("the mark follows small moves around a boundary and re-rendered sections", async ({ page }) => {
  await page.goto("/en");
  // Puts the top of Experience at the given fraction of the screen height.
  const place = (fraction: number) =>
    page.evaluate((value) => {
      const top = document.getElementById("experience")!.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - window.innerHeight * value, behavior: "instant" });
    }, fraction);

  for (const [fraction, name] of [[-0.4, "Experience"], [0.455, "Home"], [0.445, "Experience"], [-0.4, "Experience"]] as const) {
    await place(fraction);
    await expect(marked(page), `at ${fraction}`).toHaveText(name);
  }

  await place(1);
  await expect(marked(page)).toHaveText("Home");
  await page.evaluate(() => {
    const section = document.getElementById("experience")!;
    section.replaceWith(section.cloneNode(true));
  });
  await place(-0.1);
  await expect(marked(page)).toHaveText("Experience");
});

test("content never overflows sideways", async ({ page, isMobile }) => {
  test.skip(isMobile, "widths are set by hand");
  for (const width of [320, 360, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    for (const locale of ["en", "es"]) {
      await page.goto(`/${locale}`);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(extra, `${locale} at ${width}px`).toBeLessThanOrEqual(0);
    }
  }
});

test("reduced motion removes smooth scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});
