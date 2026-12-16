import { expect, test, type Page } from "@playwright/test";

const hero = (page: Page) => page.locator("#home");

for (const [locale, title, greeting, action] of [
  ["en", "Software Developer.", "Hi, I'm Santiago Cuadros.", "View Projects"],
  ["es", "Desarrollador de software.", "Hola, soy Santiago Cuadros.", "Ver proyectos"],
] as const) {
  test(`${locale}: the hero leads with the role and links only to approved destinations`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(hero(page).getByText(greeting)).toBeVisible();
    await expect(hero(page)).toContainText("Anyone AI");

    // "View Projects" is the only action: the profile links live in Contact.
    await expect(hero(page).getByRole("link")).toHaveCount(1);
    await expect(hero(page).locator("a[download], a[href^='mailto'], a[target='_blank']")).toHaveCount(0);

    await hero(page).getByRole("link", { name: action }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator("#projects")).toBeInViewport();
  });
}

test("the headline and actions are on screen without scrolling", async ({ page }) => {
  await page.goto("/es");
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
  await expect(hero(page).getByRole("link", { name: "Ver proyectos" })).toBeInViewport({ ratio: 1 });
});

test("the entrance plays once per session", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const heading = page.getByRole("heading", { level: 1 });
  await page.goto("/en");
  await expect(heading).toHaveCSS("animation-name", "hero-rise");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-intro", "seen");
  await expect(heading).toHaveCSS("animation-name", "none");
});

test("reduced motion gets the still sculpture and no scene engine", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator(".hero-poster")).toHaveCSS("background-image", /poster\.webp/);
  await expect(page.locator("#home canvas")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Pause" })).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("animation-name", "none");
});

test("without JavaScript the content and the still sculpture are there", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(hero(page).getByRole("link", { name: "View Projects" })).toBeVisible();
  await expect(page.locator(".hero-poster")).toHaveCSS("background-image", /poster\.webp/);
  await context.close();
});

test("the light theme has a light stage with its own crystal", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "light"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  // No dark surface left: the page shows through, and the bar is simply light.
  await expect(hero(page)).not.toHaveAttribute("data-theme");
  await expect(hero(page)).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(hero(page)).toHaveCSS("background-image", "none");
  await expect(page.locator("header nav")).not.toHaveAttribute("data-theme");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("color", "rgb(20, 23, 31)");
  await expect(page.locator(".hero-poster")).toHaveCSS("background-image", /poster-light\.webp/);
});

test.describe("running scene", () => {
  test.skip(({ browserName }) => browserName !== "chromium", "headless WebGL is only dependable here");

  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
  });

  test("changes its glass with the theme, without starting over", async ({ page }) => {
    const textures: string[] = [];
    page.on("request", (request) => request.url().includes("atlas") && textures.push(request.url().split("/").pop()!));
    await page.goto("/en");
    const scene = page.locator("#home [data-mode]");
    await expect(scene).toHaveAttribute("data-glass", "dark");
    await expect.poll(async () => Number(await scene.getAttribute("data-frames"))).toBeGreaterThan(0);
    expect(textures).toEqual(["atlas.webp"]);

    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(scene).toHaveAttribute("data-glass", "light");
    await expect.poll(() => textures).toContain("atlas-light.webp");
    await expect(scene).toHaveAttribute("data-mode", "webgl");

    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(scene).toHaveAttribute("data-glass", "dark");
    await expect(scene).toHaveAttribute("data-mode", "webgl");
  });

  test("draws in the hero and can be paused", async ({ page }) => {
    await page.goto("/en");
    const scene = page.locator("#home [data-mode]");
    await expect(scene).toHaveAttribute("data-mode", "webgl");
    await scene.scrollIntoViewIfNeeded();
    await expect(scene).toHaveAttribute("data-frameloop", "always");

    // Nothing is on screen all the time; the controls exist for the keyboard and screen readers.
    const pause = page.getByRole("button", { name: "Pause" });
    await expect(pause).not.toBeInViewport();
    await pause.focus();
    await expect(pause).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Enter");
    await expect(scene).toHaveAttribute("data-frameloop", "demand");
    const play = page.getByRole("button", { name: "Play" });
    await expect(play).toHaveAttribute("aria-pressed", "true");
    await expect(play).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Enter");
    await expect(scene).toHaveAttribute("data-frameloop", "always");

    // Leaving them hides them again.
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    await expect(pause).not.toBeInViewport();
  });

  test("the hero shows no permanent controls", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("#home [data-mode]")).toHaveAttribute("data-mode", "webgl");
    const box = await page.locator("#home [data-controls]").boundingBox();
    expect(box!.width).toBeLessThanOrEqual(1);
    for (const name of ["Shatter", "Pause"]) await expect(page.getByRole("button", { name })).not.toBeInViewport();
  });

  test.describe("click to fragment", () => {
    // Headless browsers draw on the CPU, so the entrance is slow and the scene may
    // fall back to the still image after a few seconds: keep every step quick.
    // The timing rules (length, ignoring repeats) are unit-tested in scene/shatter.test.ts.
    const canvas = (page: Page) => page.locator("#home canvas");
    const active = (page: Page) => expect(canvas(page)).toHaveAttribute("data-shatter", "active", { timeout: 400 });
    /** Retries the action until it fragments the figure; only a run the scene gave up on for low FPS is skipped. */
    const fragments = async (page: Page, action: () => Promise<void>) => {
      try {
        await expect(async () => {
          await action();
          await active(page);
        }).toPass({ timeout: 20_000 });
      } catch (error) {
        // Only a slow CPU is excused. A WebGL failure ("failure") or anything else is a real failure.
        const lost = await page.locator("#home [data-mode]").getAttribute("data-lost");
        test.skip(lost === "fps", "the scene fell back to the still image because this CPU is too slow");
        throw error;
      }
    };
    const ready = async (page: Page) => {
      await page.goto("/en");
      await expect(canvas(page)).toHaveAttribute("data-shatter", "idle");
      await canvas(page).scrollIntoViewIfNeeded();
    };

    test("a click fragments the figure and repeated clicks do not break it", async ({ page, hasTouch }) => {
      test.skip(hasTouch, "the touch test covers this");
      await ready(page);
      // Clicks before the entrance ends are ignored on purpose, so retry until one takes.
      await fragments(page, () => canvas(page).click());
      // Repeats in the same instant: no error, and no reset of the running animation.
      const failed = await page.evaluate(() => {
        try {
          const element = document.querySelector<HTMLElement>("#home canvas");
          element?.click();
          element?.click();
          return false;
        } catch {
          return true;
        }
      });
      expect(failed).toBe(false);
    });

    test("a tap does the same", async ({ page, hasTouch }) => {
      test.skip(!hasTouch, "needs a touch screen");
      await ready(page);
      await fragments(page, () => canvas(page).tap());
    });

    test("a button does it from the keyboard, and pausing disables it", async ({ page }) => {
      await ready(page);
      const button = page.getByRole("button", { name: "Shatter" });
      await button.focus();
      await fragments(page, () => page.keyboard.press("Enter"));

      const pause = page.getByRole("button", { name: "Pause" });
      await pause.focus();
      await page.keyboard.press("Enter");
      await expect(button).toHaveAttribute("aria-disabled", "true");
    });

    test("reduced motion shows the still figure and no fragmentation control", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/en");
      await expect(page.locator(".hero-poster")).toBeVisible();
      await expect(page.getByRole("button", { name: "Shatter" })).toHaveCount(0);
      await expect(page.locator("#home canvas")).toHaveCount(0);
    });
  });

  test("nothing shifts while the scene loads", async ({ page }) => {
    await page.addInitScript(() => {
      const state = window as unknown as { shift: number };
      state.shift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { value: number })[]) state.shift += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto("/en");
    await page.waitForTimeout(3500);
    expect(await page.evaluate(() => (window as unknown as { shift: number }).shift)).toBeLessThan(0.01);
  });
});
