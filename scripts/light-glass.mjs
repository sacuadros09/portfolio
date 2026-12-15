// The sculpture's material for the light theme. On a dark stage the glass is light
// added to black; on a light page it must instead tint and shade what is behind
// it. This reads how much light each pixel of the reference catches and paints it
// as crystal: an ice haze, steel blue volume, silver where the reference reflects
// white, sapphire where it reflects blue, and white sparks on the sharpest edges.
// It is not an inversion: the brightest points stay the brightest.

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/** Colour along the light caught, for blue reflections and for neutral ones. */
const sapphire = [
  [0.0, [150, 196, 226]],
  [0.22, [86, 150, 196]],
  [0.5, [24, 96, 154]],
  [0.78, [10, 62, 112]],
  [1.0, [28, 108, 170]],
];
const silver = [
  [0.0, [178, 196, 212]],
  [0.22, [128, 148, 170]],
  [0.5, [82, 100, 124]],
  [0.78, [48, 62, 84]],
  [1.0, [104, 124, 148]],
];

function ramp(stops, v) {
  const at = stops.findIndex(([p]) => p >= v);
  if (at <= 0) return stops[0][1];
  const [p0, c0] = stops[at - 1];
  const [p1, c1] = stops[at];
  return mix(c0, c1, (v - p0) / (p1 - p0));
}

/** @returns straight-alpha RGBA of the whole reference, `width` x `height`. */
export function lightGlass(rgb, width, height) {
  const size = width * height;
  const value = new Float32Array(size);
  for (let i = 0; i < size; i++) value[i] = Math.max(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]) / 255;

  const out = Buffer.alloc(size * 4);
  const at = (x, y) => value[clamp(y, 0, height - 1) * width + clamp(x, 0, width - 1)];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const v = value[i];
      if (v <= 0.008) continue;
      const blue = clamp(((rgb[i * 3 + 2] - rgb[i * 3]) / 255 / v) * 1.4);
      // Edges facing the key light (up and left) catch it; the others shade.
      const slope = at(x - 2, y - 2) - at(x + 2, y + 2);
      let colour = mix(ramp(silver, v), ramp(sapphire, v), smooth(0.1, 0.7, blue));
      colour = mix(colour, [255, 255, 255], clamp(-slope * 1.3) * smooth(0.25, 0.8, v));
      colour = mix(colour, [255, 255, 255], smooth(0.9, 1, v) * 0.85);
      // Faint sheets stay see-through; edges and reflections gain body.
      const alpha = clamp(Math.pow(smooth(0.008, 0.56, v), 0.64) * 0.97 + Math.abs(slope) * 0.25);
      out.set([...colour.map(Math.round), Math.round(alpha * 255)], i * 4);
    }
  return out;
}
