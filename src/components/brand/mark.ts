/**
 * The personal mark: the single source for the navbar, footer, favicon and any
 * animation. It is temporary ("Filo"); to replace it, change the data here.
 */
export const personalMark = {
  viewBox: "0 0 48 48",
  // Each piece has an id so it can be animated on its own.
  pieces: [
    { id: "top", accent: false, d: "M41 9C29 2 11 4 8 17c5-5 14-7 22-5 4 1 8 0 11-3Z" },
    { id: "shard", accent: true, d: "M9 20.5 33 24l7 7-23-4.5Z" },
    { id: "bottom", accent: false, d: "M7 39c12 7 30 5 33-8-5 5-14 7-22 5-4-1-8 0-11 3Z" },
  ],
} as const;

/** Standalone icon: a dark tile, so it reads on light and dark browser tabs alike. */
export function faviconSvg() {
  const paths = personalMark.pieces
    .map((piece) => `<path fill="${piece.accent ? "#72c7f0" : "#f5f5f5"}" d="${piece.d}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${personalMark.viewBox}"><rect width="48" height="48" rx="11" fill="#080a0f"/>${paths}</svg>`;
}
