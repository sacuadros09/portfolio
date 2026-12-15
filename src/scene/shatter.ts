/** The glass tornado after a click: expansion, vortex, reconstruction, settle. The shader's phases assume it. */
export const SHATTER_SECONDS = 4.3;

type StartCheck = {
  /** Paused or reduced motion: the figure stays still. */
  still: boolean;
  /** The render loop is off (tab hidden or scene off screen). */
  frameloop: "always" | "demand" | "never";
  /** The entrance assembly has finished. */
  assembled: boolean;
  /** Wall-clock ms now, and when the last fragmentation began. */
  now: number;
  start: number;
};

/** Whether a fragmentation is still running. Timed on the wall clock so a slow device finishes in time. */
export function isShattering(now: number, start: number) {
  return now - start < SHATTER_SECONDS * 1000;
}

/** 0 when idle, otherwise 0..1 through the animation. */
export function shatterProgress(now: number, start: number) {
  return isShattering(now, start) ? Math.max(0, now - start) / (SHATTER_SECONDS * 1000) : 0;
}

/** Repeated clicks never interrupt a running fragmentation. */
export function canStartShatter({ still, frameloop, assembled, now, start }: StartCheck) {
  return !still && frameloop !== "never" && assembled && !isShattering(now, start);
}
