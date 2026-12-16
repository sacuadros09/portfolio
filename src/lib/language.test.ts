import { describe, expect, it } from "vitest";
import { languageScript } from "./language";

/** Runs the inline script against a stand-in document, as the browser does before React. */
function click(pathname: string, hash: string, language: string) {
  let listener: ((event: unknown) => void) | undefined;
  const link = { href: `/${language}`, getAttribute: () => language };
  const doc = { cookie: "", addEventListener: (_: string, fn: (event: unknown) => void) => (listener = fn) };
  new Function("document", "location", languageScript)(doc, { pathname, hash });
  listener?.({ target: { closest: () => link } });
  return { href: link.href, cookie: doc.cookie };
}

describe("language script", () => {
  it("keeps the section and remembers the choice before React is active", () => {
    expect(click("/en", "#projects", "es")).toEqual({
      href: "/es#projects",
      cookie: "NEXT_LOCALE=es; Path=/; Max-Age=31536000; SameSite=Lax",
    });
  });

  it("keeps the page of a case study", () => {
    expect(click("/es/projects/fitmind-ai", "", "en").href).toBe("/en/projects/fitmind-ai");
  });

  it("ignores clicks outside the language links", () => {
    let listener: ((event: unknown) => void) | undefined;
    new Function("document", "location", languageScript)(
      { cookie: "", addEventListener: (_: string, fn: (event: unknown) => void) => (listener = fn) },
      { pathname: "/en", hash: "" },
    );
    expect(() => listener?.({ target: { closest: () => null } })).not.toThrow();
  });
});
