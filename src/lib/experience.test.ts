import { describe, expect, it } from "vitest";
import { experience } from "@/content/experience";
import { locales } from "@/i18n/config";
import { formatMonth } from "./month";

describe("experience content", () => {
  it("is ordered by start date, newest first", () => {
    const starts = experience.map((entry) => entry.start);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  it("has valid periods", () => {
    for (const { start, end } of experience) {
      expect(start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      if (end) {
        expect(end).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
        expect(end >= start).toBe(true);
      }
    }
  });

  it("is complete in both languages", () => {
    for (const entry of experience) {
      for (const locale of locales) {
        const texts = [entry.role, entry.location, entry.summary, ...entry.contributions];
        for (const text of texts) expect(text[locale].trim()).not.toBe("");
      }
    }
  });

  it("publishes no contact data or unapproved selection claim", () => {
    expect(JSON.stringify(experience)).not.toMatch(/@|\+57|3 ?%|top 3/i);
  });

  it("formats months for each language without shifting the date", () => {
    expect(formatMonth("2026-11", "en")).toBe("Nov 2026");
    expect(formatMonth("2026-01", "es")).toBe("ene 2026");
  });
});
