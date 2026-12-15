/**
 * Where piece `index` of `count` waits before assembling: spread around a circle,
 * at alternating distances and tilts. Deterministic, so server and client agree,
 * and independent of the shapes, so any logo works. Units are fractions of its size.
 */
export function scatter(index: number, count: number) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 3;
  const radius = 0.55 + (index % 3) * 0.2;
  const round = (value: number) => Math.round(value * 1000) / 1000;
  return {
    x: round(Math.cos(angle) * radius),
    y: round(Math.sin(angle) * radius),
    rotate: (index % 2 ? -1 : 1) * (40 + (index % 4) * 25),
  };
}
