import { describe, expect, it } from "vitest";
import { canStartShatter, isShattering, shatterProgress, SHATTER_SECONDS } from "./shatter";

const ready = { still: false, frameloop: "always", assembled: true, now: 10_000, start: -1e9 } as const;

describe("fragmentation on click", () => {
  it("lasts between 3.5 and 4.8 seconds, never more than 5", () => {
    expect(SHATTER_SECONDS).toBeGreaterThanOrEqual(3.5);
    expect(SHATTER_SECONDS).toBeLessThanOrEqual(4.8);
  });

  it("reports progress from 0 to 1 and then goes idle", () => {
    expect(shatterProgress(1000, 1000)).toBe(0);
    expect(shatterProgress(1000 + SHATTER_SECONDS * 500, 1000)).toBeCloseTo(0.5);
    expect(shatterProgress(1000 + SHATTER_SECONDS * 1000, 1000)).toBe(0);
    expect(isShattering(1000 + SHATTER_SECONDS * 1000 - 1, 1000)).toBe(true);
  });

  it("starts from rest", () => {
    expect(canStartShatter(ready)).toBe(true);
  });

  it("ignores repeated clicks while it runs, then accepts the next one", () => {
    const start = 10_000;
    expect(canStartShatter({ ...ready, now: start + 100, start })).toBe(false);
    expect(canStartShatter({ ...ready, now: start + 4000, start })).toBe(false);
    expect(canStartShatter({ ...ready, now: start + SHATTER_SECONDS * 1000, start })).toBe(true);
  });

  it("does nothing when paused, still, off screen or before the entrance ends", () => {
    expect(canStartShatter({ ...ready, still: true })).toBe(false);
    expect(canStartShatter({ ...ready, frameloop: "never" })).toBe(false);
    expect(canStartShatter({ ...ready, assembled: false })).toBe(false);
  });
});
