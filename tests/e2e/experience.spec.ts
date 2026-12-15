import { expect, test, type Page } from "@playwright/test";

const section = (page: Page) => page.locator("#experience");
const organisations = [/Anyone AI/, /Universidad Icesi/, /InnLab/, /Sperientia \/ Rhinosight/];

for (const [locale, title, present, internship] of [
  ["en", "Experience", "Present", "Internship"],
  ["es", "Experiencia", "Actual", "Práctica"],
] as const) {
  test(`${locale}: four roles, in the owner's order, each labelled for what it is`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await expect(section(page).getByRole("heading", { level: 2 })).toHaveText(title);
    await expect(section(page).getByRole("heading", { level: 3 })).toHaveText(organisations);

    const entries = section(page).getByRole("article");
    await expect(entries).toHaveCount(4);
    await expect(entries.nth(0)).toContainText("Fellowship");
    await expect(entries.nth(3)).toContainText(internship);
    await expect(section(page).getByText(/most recent first|lo más reciente/)).toHaveCount(0);
    await expect(section(page).getByText(present, { exact: true })).toHaveCount(1);
    await expect(section(page).locator("time").first()).toHaveAttribute("datetime", "2026-11");
    await expect(section(page)).not.toContainText(/3 ?%/);
    await expect(section(page).getByRole("link")).toHaveCount(0);
  });
}

test("the navbar brings the heading into view, clear of the bar", async ({ page, isMobile }) => {
  await page.goto("/en");
  const bar = page.getByRole("navigation", { name: "Main" });
  if (isMobile) await bar.getByRole("button", { name: "Open menu" }).click();
  await bar.getByRole("link", { name: "Experience" }).click();

  const heading = section(page).getByRole("heading", { level: 2 });
  await expect(heading).toBeInViewport({ ratio: 1 });
  // The mobile menu closes with a short animation; measure the bar once it has.
  if (isMobile) await expect(bar.getByRole("link", { name: "Experience" })).toBeHidden();
  const barBox = (await bar.boundingBox())!;
  await expect.poll(async () => (await heading.boundingBox())!.y).toBeGreaterThan(barBox.y + barBox.height);
});

test("reduced motion shows every entry at rest", async ({ page }) => {
  await page.goto("/en");
  for (const body of await page.locator(".timeline-body").all()) {
    await expect(body).toHaveCSS("animation-name", "none");
    await expect(body).toHaveCSS("opacity", "1");
  }
});

test("with motion, an entry in view is fully readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  const last = page.locator(".timeline-body").last();
  await last.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(last).toHaveCSS("opacity", "1");
});

test("the timeline needs no JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/es");
  await expect(section(page).getByRole("heading", { level: 3 })).toHaveText(organisations);
  await context.close();
});
