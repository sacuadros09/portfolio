import { describe, expect, it } from "vitest";
import { defaultLocale, isLocale, localeCookie, localizedPath, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localeRedirects } from "@/i18n/redirects";

describe("i18n", () => {
  it("supports English and Spanish, with English as default", () => {
    expect(locales).toEqual(["en", "es"]);
    expect(defaultLocale).toBe("en");
    expect(isLocale("es")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("has a non-empty title for every locale", () => {
    for (const locale of locales) {
      expect(dictionaries[locale].meta.title).not.toBe("");
    }
  });

  it("keeps the page when switching language", () => {
    expect(localizedPath("/en", "es")).toBe("/es");
    expect(localizedPath("/es/projects/demo", "en")).toBe("/en/projects/demo");
    expect(localizedPath("/", "es")).toBe("/es");
    expect(localizedPath("/english", "es")).toBe("/es/english");
    expect(localeCookie("es")).toContain("NEXT_LOCALE=es; Path=/");
  });

  it("has the same texts in every language", () => {
    const keys = (value: object): string[] =>
      Object.entries(value).flatMap(([key, child]) =>
        typeof child === "string" ? [child.trim() ? key : ""] : keys(child).map((k) => `${key}.${k}`),
      );
    expect(keys(dictionaries.es)).toEqual(keys(dictionaries.en));
    expect(keys(dictionaries.en)).not.toContain("");
  });

  it("checks the saved locale before falling back to the default", () => {
    expect(localeRedirects().map((r) => r.destination)).toEqual(["/es", "/en"]);
  });
});
