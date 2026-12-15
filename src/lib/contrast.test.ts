import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrast, over, parseColor, type Rgba } from "./contrast";

const css = readFileSync("src/app/globals.css", "utf8");

/** Reads the colour tokens of one theme block straight from the stylesheet. */
function tokens(theme: "dark" | "light") {
  const block = new RegExp(`\\[data-theme="${theme}"\\] \\{([^}]*)\\}`).exec(css)![1]!;
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+): ((?:#|rgb)[^;]*);/g)].map((m) => [m[1]!, parseColor(m[2]!)]),
  ) as Record<string, Rgba>;
}

const white = parseColor("#ffffff");
const black = parseColor("#000000");

describe.each(["dark", "light"] as const)("%s theme contrast", (theme) => {
  const t = tokens(theme);
  const solid = [t.canvas!, t.surface!, t.depth!];
  const text = [t.ink!, t.muted!, t.accent!];

  it("keeps text readable on every solid background", () => {
    for (const background of solid) {
      for (const colour of text) expect(contrast(colour, background)).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast(t["on-accent"]!, t.accent!)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps the mark and the current section clear", () => {
    for (const background of solid) expect(contrast(t.mark!, background)).toBeGreaterThanOrEqual(4.5);
    for (const backdrop of [black, white]) {
      const bar = over(t["glass-nav"]!, backdrop);
      // The light theme tints the current section with a plain colour, so it can be measured.
      const pill = t["nav-active"] ? over(t["nav-active"], bar) : bar;
      expect(contrast(t.mark!, pill)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps control borders visible", () => {
    for (const background of [t.canvas!, t.surface!]) {
      expect(contrast(t["line-strong"]!, background)).toBeGreaterThanOrEqual(3);
    }
  });

  it("keeps the modal readable over the worst possible backdrop", () => {
    for (const backdrop of [black, white]) {
      const bar = over(t["glass-bar"]!, backdrop);
      for (const colour of text) expect(contrast(colour, bar)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps the navbar readable over the worst possible backdrop, blurred or not", () => {
    for (const backdrop of [black, white]) {
      const bar = over(t["glass-nav"]!, backdrop);
      expect(contrast(t.ink!, bar)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.muted!, bar)).toBeGreaterThanOrEqual(4.5);
      // The bar uses the accent for the focus ring, not for text.
      expect(contrast(t.accent!, bar)).toBeGreaterThanOrEqual(3);
    }
  });

  it("keeps text readable on glass cards, highlight included", () => {
    for (const background of solid) {
      const card = over(t["glass-card"]!, background);
      for (const surface of [card, over(t["glass-shine"]!, card)]) {
        for (const colour of text) expect(contrast(colour, surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});
