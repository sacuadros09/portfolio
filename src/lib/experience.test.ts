import { describe, expect, it } from "vitest";
import { experience } from "@/content/experience";
import { locales } from "@/i18n/config";
import { formatMonth } from "./month";

describe("experience content", () => {
  it("is ordered by relevance, as the owner chose, with the ongoing fellowship first", () => {
    expect(experience.map((entry) => entry.id)).toEqual(["anyone-ai", "icesi", "innlab", "sperientia"]);
    expect(experience.filter((entry) => entry.end === null).map((entry) => entry.id)).toEqual(["anyone-ai"]);
  });

  it("keeps each role's real dates", () => {
    const periods = Object.fromEntries(experience.map((entry) => [entry.id, [entry.start, entry.end]]));
    expect(periods).toEqual({
      "anyone-ai": ["2026-11", null],
      icesi: ["2025-09", "2026-01"],
      innlab: ["2025-02", "2025-12"],
      sperientia: ["2025-12", "2026-06"],
    });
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
