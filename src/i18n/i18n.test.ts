import { describe, expect, it } from "vitest";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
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

  it("checks the saved locale before falling back to the default", () => {
    expect(localeRedirects().map((r) => r.destination)).toEqual(["/es", "/en"]);
  });
});
