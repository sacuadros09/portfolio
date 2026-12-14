export type Tier = "high" | "medium" | "low";

export type TierSettings = {
  maxDpr: number;
};

export const tiers: Record<Tier, TierSettings> = {
  high: { maxDpr: 2 },
  medium: { maxDpr: 1.5 },
  low: { maxDpr: 1 },
};

export type DeviceHints = {
  width: number;
  coarsePointer: boolean;
  cores?: number;
  memory?: number;
  saveData?: boolean;
};

export function pickTier(hints: DeviceHints): Tier | "fallback" {
  const cores = hints.cores ?? 4;
  const memory = hints.memory ?? 4;
  if (hints.saveData || cores <= 2 || memory <= 2) return "fallback";
  if (hints.coarsePointer || hints.width < 768) {
    return cores >= 8 && memory >= 6 ? "medium" : "low";
  }
  return cores >= 8 ? "high" : "medium";
}

/**
 * Runtime correction from the measured frame rate. Lowers resolution first,
 * which keeps the sculpture intact; gives up only when that is not enough.
 */
export function adaptDpr(dpr: number, fps: number): number | "fallback" {
  if (fps >= 45) return dpr;
  if (dpr > 1) return Math.max(1, dpr - 0.25);
  if (dpr > 0.75) return fps < 30 ? 0.75 : dpr;
  return fps < 20 ? "fallback" : dpr;
}
