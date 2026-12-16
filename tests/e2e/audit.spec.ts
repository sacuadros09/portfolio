import { expect, test } from "@playwright/test";
import { actionsOpen, closedOnly, openOnly } from "./availability";

// Phase 9 technical audit: SEO and security surface of the production build.
// The site address is not decided yet, so SITE_URL is unset here: what depends on it must be absent.

for (const locale of ["en", "es"] as const) {
  test(`${locale}: metadata, structured data and security headers`, async ({ page, request }) => {
    const response = await page.goto(`/${locale}`);
    const headers = response!.headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["x-powered-by"]).toBeUndefined();

    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    const title = await page.title();
    expect(title).toContain("Santiago Cuadros");
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description!.length).toBeGreaterThan(50);
    expect(description!.length).toBeLessThan(170);

    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", locale === "en" ? "en_US" : "es_CO");
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image).toBeTruthy();

    // Without SITE_URL nothing points at an invented address.
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);

    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
    expect(ld["@type"]).toBe("Person");
    expect(ld.name).toBe("Santiago Cuadros Mateus");
    expect(ld.sameAs).toEqual(["https://github.com/sacuadros09", "https://www.linkedin.com/in/santiago-cuadros-aiengineer/"]);
    expect(JSON.stringify(ld)).not.toMatch(/mailto|Cali|\+57|@[a-z]+\./i);

    const preview = await request.get(new URL(image!).pathname);
    expect(preview.ok()).toBe(true);
    expect(preview.headers()["content-type"]).toContain("image/png");
  });
}

test("robots allows crawling and the sitemap stays empty until the address exists", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/User-Agent: \*/i);
  expect(robots).toMatch(/Allow: \//i);
  expect(robots).not.toMatch(/Sitemap:/i);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain("<loc>");
});

test("unfinished case studies answer 404 and are not listed", async ({ page, request }) => {
  test.skip(actionsOpen, closedOnly);
  for (const locale of ["en", "es"]) {
    for (const slug of ["batalla-naval-futbolera", "ai-research-agent", "fitmind-ai", "datalens-ai", "fragmented-identity"]) {
      expect((await page.goto(`/${locale}/projects/${slug}`))!.status(), `${locale}/${slug}`).toBe(404);
    }
  }
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("/projects/");
});

test("a case study has its own localized title and description", async ({ page }) => {
  test.skip(!actionsOpen, openOnly);
  await page.goto("/es/projects/fitmind-ai");
  expect(await page.title()).toContain("Santiago Cuadros");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "es_CO");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
});
