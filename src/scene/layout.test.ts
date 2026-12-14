import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildMesh, fitScale, FLOATS_PER_VERTEX, layout } from "./layout";

describe("glass layout", () => {
  const [atlasWidth, atlasHeight] = layout.atlas as [number, number];

  it("has its committed assets", () => {
    for (const name of ["atlas", "poster"]) {
      expect(existsSync(`public/fragmented-identity/${name}.webp`)).toBe(true);
    }
  });

  it("keeps every fragment inside the image and the atlas", () => {
    expect(layout.fragments.length).toBeGreaterThan(30);
    for (const [x, y, w, h, u, v, depth] of layout.fragments) {
      expect(x! >= 0 && y! >= 0 && x! + w! <= layout.width && y! + h! <= layout.height).toBe(true);
      expect(u! + w! <= atlasWidth && v! + h! <= atlasHeight).toBe(true);
      expect(Math.abs(depth!)).toBeLessThanOrEqual(1);
    }
  });

  it("builds one deterministic quad per fragment", () => {
    const mesh = buildMesh(layout);
    expect(mesh.vertices).toHaveLength(layout.fragments.length * 4 * FLOATS_PER_VERTEX);
    expect(Math.max(...mesh.indices)).toBe(layout.fragments.length * 4 - 1);
    expect(mesh.vertices.every(Number.isFinite)).toBe(true);
    expect(buildMesh(layout)).toEqual(mesh);
  });

  it("fits the frame inside the canvas", () => {
    const [, , width, height] = layout.frame as [number, number, number, number];
    for (const [w, h] of [[390, 844], [1280, 800]] as const) {
      const scale = fitScale(layout.frame, w, h);
      expect(width * scale).toBeLessThanOrEqual(w);
      expect(height * scale).toBeLessThanOrEqual(h);
    }
  });
});
