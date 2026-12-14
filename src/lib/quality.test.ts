import { describe, expect, it } from "vitest";
import { adaptDpr, pickTier } from "./quality";

describe("pickTier", () => {
  it("chooses by device capability", () => {
    expect(pickTier({ width: 1920, coarsePointer: false, cores: 12, memory: 8 })).toBe("high");
    expect(pickTier({ width: 390, coarsePointer: true, cores: 6, memory: 4 })).toBe("low");
    expect(pickTier({ width: 1920, coarsePointer: false, cores: 2 })).toBe("fallback");
    expect(pickTier({ width: 1920, coarsePointer: false, saveData: true })).toBe("fallback");
  });
});

describe("adaptDpr", () => {
  it("keeps quality when the frame rate is healthy", () => {
    expect(adaptDpr(1.75, 60)).toBe(1.75);
  });

  it("lowers resolution before giving up", () => {
    expect(adaptDpr(1.75, 30)).toBe(1.5);
    expect(adaptDpr(1, 25)).toBe(0.75);
    expect(adaptDpr(0.75, 12)).toBe("fallback");
  });
});
