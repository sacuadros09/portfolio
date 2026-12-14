import { describe, expect, it } from "vitest";
import { allProjects } from "@/content/projects";
import { locales } from "@/i18n/config";
import { bentoSpans } from "./bento";

describe("project content", () => {
  it("has unique, URL safe slugs and one featured project", () => {
    const slugs = allProjects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(allProjects.filter((project) => project.featured)).toHaveLength(1);
  });

  it("is complete in both languages", () => {
    for (const project of allProjects) {
      const study = project.caseStudy;
      const texts = [project.title, project.summary, study.overview, ...study.scope, ...(study.decisions ?? [])];
      for (const text of texts) for (const locale of locales) expect(text[locale].trim()).not.toBe("");
    }
  });

  it("claims no results, decisions, images or demos for planned work", () => {
    for (const project of allProjects.filter((item) => item.status === "planned")) {
      expect(project.links?.demo).toBeUndefined();
      expect(project.image).toBeUndefined();
      const study = project.caseStudy;
      expect([study.decisions, study.challenges, study.results, study.architecture]).toEqual(Array(4).fill(undefined));
    }
  });

  it("only links to secure addresses", () => {
    for (const project of allProjects) {
      for (const link of Object.values(project.links ?? {})) expect(link).toMatch(/^https:\/\//);
    }
  });
});

describe("bento spans", () => {
  it("fills every row for any number of cards", () => {
    expect(bentoSpans(4)).toEqual([7, 5, 5, 7]);
    expect(bentoSpans(3)).toEqual([7, 5, 12]);
    expect(bentoSpans(1)).toEqual([12]);
    expect(bentoSpans(0)).toEqual([]);
  });
});
