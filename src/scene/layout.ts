import { createRandom } from "@/lib/random";
import data from "./glass.json";

/** Where each fragment sits in the reference image and in the atlas. */
export type Layout = {
  width: number;
  height: number;
  /** Visible part of the image: x, y, width, height. */
  frame: number[];
  atlas: number[];
  /** x, y, width, height, atlas u, atlas v, depth, detaches */
  fragments: number[][];
};

export const layout: Layout = data;

/** position, uv, centre, then depth, detaches, seed, delay */
export const FLOATS_PER_VERTEX = 10;

/** One textured quad per fragment, merged so a single draw call paints them all. */
export function buildMesh({ atlas, fragments }: Layout) {
  const random = createRandom(11);
  const vertices = new Float32Array(fragments.length * 4 * FLOATS_PER_VERTEX);
  const indices = new Uint16Array(fragments.length * 6);

  // Far pieces first; blending is additive so this only matters for readability.
  [...fragments]
    .sort((a, b) => a[6]! - b[6]!)
    .forEach(([x, y, w, h, u, v, depth, detaches], index) => {
      const cx = x! + w! / 2;
      const cy = y! + h! / 2;
      const seed = random();
      // The head forms first; shoulders and outer shards settle last.
      const delay = Math.min(1, Math.hypot(cx - 560, cy - 420) / 800) * 0.75 + seed * 0.25;
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ].forEach(([i, j], corner) => {
        vertices.set(
          [
            x! + i! * w!,
            y! + j! * h!,
            (u! + i! * w!) / atlas[0]!,
            (v! + j! * h!) / atlas[1]!,
            cx,
            cy,
            depth!,
            detaches!,
            seed,
            delay,
          ],
          (index * 4 + corner) * FLOATS_PER_VERTEX,
        );
      });
      const first = index * 4;
      indices.set([first, first + 1, first + 2, first, first + 2, first + 3], index * 6);
    });

  return { vertices, indices };
}

/** Contain-fits the frame, keeping a small margin. Returns canvas pixels per image pixel. */
export function fitScale(frame: number[], width: number, height: number) {
  return Math.min(width / frame[2]!, height / frame[3]!) * 0.96;
}
