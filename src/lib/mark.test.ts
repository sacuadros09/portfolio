import { describe, expect, it } from "vitest";
import { faviconSvg, mark } from "@/components/brand/mark";

describe("personal mark", () => {
  it("builds the favicon from the monogram of the logo", () => {
    for (const piece of mark("mini").pieces) expect(faviconSvg()).toContain(`d="${piece.d}"`);
  });

  it("leaves the finer parts out of the smaller sizes", () => {
    expect(mark("compact").pieces.map((p) => p.part)).not.toContain("frame");
    expect(new Set(mark("mini").pieces.map((p) => p.part))).toEqual(new Set(["monogram"]));
    expect(mark("full").pieces.length).toBeGreaterThan(mark("compact").pieces.length);
  });
});
