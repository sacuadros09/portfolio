import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { mark } from "@/components/brand/mark";
import { about } from "@/content/about";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { allProjects } from "@/content/projects";
import { stack } from "@/content/stack";
import { locales } from "@/i18n/config";
import { contactLinks, contactPlacement, linksFor } from "./contact";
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

  it("tells a software developer's story in two short paragraphs, without the removed pieces", () => {
    expect(about.story).toHaveLength(2);
    for (const locale of locales) for (const paragraph of about.story) expect(paragraph[locale].length).toBeLessThan(460);
    expect(about.story[0].en).toMatch(/software developer/i);
    expect(about.story[1].en).toMatch(/artificial intelligence/i);
    const keys = Object.keys(about);
    for (const removed of ["motto", "edge", "offScreen"]) expect(keys).not.toContain(removed);
    expect(JSON.stringify(about)).not.toMatch(/Batalla Naval|football|fútbol|Design first|Primero el diseño/i);
  });
});

describe("contact placement", () => {
  const all = { cv: "/cv.pdf", github: "https://github.com/example", linkedin: "https://linkedin.com/in/example", email: "hello@example.com" };

  it("orders each place as the owner decided", () => {
    expect(Object.keys(contactPlacement)).toEqual(["contact"]);
    expect(linksFor("contact", all).map((link) => link.key)).toEqual(["email", "github", "linkedin", "cv"]);
  });

  it("leaves out anything that is not approved yet", () => {
    expect(linksFor("contact", { ...all, github: null, cv: null }).map((link) => link.key)).toEqual(["email", "linkedin"]);
    expect(linksFor("contact", { cv: null, github: null, linkedin: null, email: null })).toEqual([]);
  });

  it("publishes the approved destinations in Contact", () => {
    const today = { cv: profile.cv.en, github: profile.links.github, linkedin: profile.links.linkedin, email: profile.links.email };
    expect(linksFor("contact", today).map((link) => link.key)).toEqual(["email", "github", "linkedin", "cv"]);
  });
});

describe("contact links", () => {
  it("shows nothing until a destination is approved", () => {
    expect(contactLinks({ email: null, github: null, linkedin: null })).toEqual([]);
  });

  it("uses the approved profile, without tracking parameters", () => {
    expect(profile.links).toEqual({
      github: "https://github.com/sacuadros09",
      linkedin: "https://www.linkedin.com/in/santiago-cuadros-aiengineer/",
      email: "sacuma09@gmail.com",
    });
    expect(contactLinks(profile.links).map((link) => link.key)).toEqual(["email", "github", "linkedin"]);
    for (const href of [profile.links.github, profile.links.linkedin]) expect(href).not.toMatch(/[?#]|utm_/);
  });

  it("serves one public CV per language, clean of phone, metadata and tracking", () => {
    for (const locale of ["en", "es"] as const) {
      const path = profile.cv[locale];
      expect(path).toBe(`/cv/santiago-cuadros-cv-${locale}.pdf`);
      const bytes = readFileSync(`public${path}`).toString("latin1");
      expect(bytes.startsWith("%PDF-")).toBe(true);
      expect(bytes).not.toMatch(/utm_source|chatgpt|\/Producer|\/Creator|\/Author|\/CreationDate|xmpmeta|\/Info\b/);
      // Link addresses are stored as hexadecimal strings, so look for both spellings.
      const has = (text: string) => bytes.includes(text) || bytes.includes(Buffer.from(text, "latin1").toString("hex"));
      // The portfolio link points at the production address, not at the old site.
      expect(has("https://santiago-cuadros.vercel.app")).toBe(true);
      for (const old of ["portafolio-final", "utm_source", "chatgpt"]) expect(has(old), old).toBe(false);
    }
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
    for (const count of [1, mark("full").pieces.length, 12]) {
      const places = Array.from({ length: count }, (_, i) => scatter(i, count));
      expect(new Set(places.map((p) => `${p.x},${p.y}`)).size).toBe(count);
      for (const place of places) expect(Math.hypot(place.x, place.y)).toBeGreaterThan(0.5);
      expect(places).toEqual(Array.from({ length: count }, (_, i) => scatter(i, count)));
    }
  });
});
