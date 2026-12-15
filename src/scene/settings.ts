export type SceneSettings = {
  brightness: number;
  /** Strength of the travelling light on the glass. */
  glint: number;
  float: number;
  /** Seconds between partial detachments; 0 disables them. */
  detachEvery: number;
  pointer: number;
  /** How far the depth layers separate with the pointer. */
  parallax: number;
  /** How far the whole figure turns towards the pointer (about 10° at 1). */
  tilt: number;
};

export const defaultSettings: SceneSettings = {
  brightness: 1,
  glint: 1,
  float: 1,
  detachEvery: 6,
  pointer: 1,
  parallax: 1,
  tilt: 1,
};

/** Seconds until every fragment has arrived (max delay + travel time). */
export const ASSEMBLY_SECONDS = 2.7;

export type SceneStats = {
  fps: number;
  calls: number;
  triangles: number;
  fragments: number;
  dpr: number;
};
