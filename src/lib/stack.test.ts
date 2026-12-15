import { describe, expect, it } from "vitest";
import { personalMark } from "@/components/brand/mark";
import { about } from "@/content/about";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { allProjects } from "@/content/projects";
import { stack } from "@/content/stack";
import { locales } from "@/i18n/config";
import { contactLinks } from "./contact";
import { scatter } from "./scatter";

const skills = stack.flatMap((category) => category.skills);
const nameOf = (name: (typeof skills)[number]["name"]) => (typeof name === "string" ? name : name.en);

describe("tech stack", () => {
  it("lists each skill once", () => {
    const names = skills.map((skill) => nameOf(skill.name));
    expect(new Set(names).size).toBe(names.length);
  });

  it("backs every skill marked as practised in a role or a project under way", () => {
    const inRoles = experience.flatMap((entry) => entry.technologies);
    const inProjects = allProjects.filter((p) => p.status !== "planned").flatMap((p) => p.technologies);
    for (const skill of skills) {
      if (skill.evidence === "experience") expect(inRoles).toContain(nameOf(skill.name));
      if (skill.evidence === "project") expect(inProjects).toContain(nameOf(skill.name));
    }
  });

  it("does not turn planned project technologies into skills", () => {
    const names = skills.map((skill) => nameOf(skill.name));
    for (const proposed of ["Next.js", "FastAPI", "LangGraph", "RAG", "LLMs"]) expect(names).not.toContain(proposed);
  });

  it("marks as being learned exactly what the CV says it is deepening", () => {
    expect(skills.filter((skill) => skill.learning).map((skill) => nameOf(skill.name))).toEqual([
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "LLM evaluation",
      "Agent Engineering",
    ]);
  });
});

describe("about", () => {
  it("is complete in both languages, private and without a photograph", () => {
    const text = JSON.stringify(about);
    expect(text).not.toMatch(/@|\+57|3 ?%|top 3/i);
    expect(about.photo).toBeNull();
    for (const paragraph of about.story) for (const locale of locales) expect(paragraph[locale]).not.toBe("");
  });
});

describe("contact links", () => {
  it("shows nothing until a destination is approved", () => {
    expect(contactLinks({ email: null, github: null, linkedin: null })).toEqual([]);
    expect(contactLinks(profile.links)).toEqual([]);
  });

  it("builds mail and external links", () => {
    expect(contactLinks({ email: "hello@example.com", github: "https://github.com/example", linkedin: null })).toEqual([
      { key: "email", href: "mailto:hello@example.com", external: false },
      { key: "github", href: "https://github.com/example", external: true },
    ]);
  });
});

describe("assembly", () => {
  it("separates any number of pieces, the same way every time", () => {
    for (const count of [1, personalMark.pieces.length, 12]) {
      const places = Array.from({ length: count }, (_, i) => scatter(i, count));
      expect(new Set(places.map((p) => `${p.x},${p.y}`)).size).toBe(count);
      for (const place of places) expect(Math.hypot(place.x, place.y)).toBeGreaterThan(0.5);
      expect(places).toEqual(Array.from({ length: count }, (_, i) => scatter(i, count)));
    }
  });
});
