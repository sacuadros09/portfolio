/** Motion values for code. The CSS ones live in the `--motion-*` tokens of globals.css. */
export const motion = {
  /** Seconds, for the Motion library. */
  menu: 0.18,
  spring: { type: "spring", stiffness: 420, damping: 36 },
  /** How far, in pixels, a control may lean towards the pointer. */
  magneticReach: 6,
  /** Activations of the closing mark before it says something. */
  eggThreshold: 3,
} as const;

/** Media query for effects that follow a mouse: never for touch or reduced motion. */
export const pointerEffects = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
