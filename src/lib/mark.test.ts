import { describe, expect, it } from "vitest";
import { faviconSvg, personalMark } from "@/components/brand/mark";

describe("personal mark", () => {
  it("builds the favicon from the same pieces as the logo", () => {
    for (const piece of personalMark.pieces) expect(faviconSvg()).toContain(`d="${piece.d}"`);
  });
});
