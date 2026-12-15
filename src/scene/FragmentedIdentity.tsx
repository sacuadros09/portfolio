"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { adaptDpr, pickTier, tiers, type Tier } from "@/lib/quality";
import { defaultSettings, type SceneSettings, type SceneStats } from "./settings";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

export type FragmentedIdentityProps = {
  labels: { pause: string; play: string; shatter: string };
  /** Texture with every fragment, and the assembled still image. */
  atlasUrl: string;
  posterUrl: string;
  /** Their counterparts for the light theme; without them the dark glass is kept. */
  lightAtlasUrl?: string;
  lightPosterUrl?: string;
  settings?: SceneSettings;
  replayKey?: number;
  /** Skip the assembly: start with the sculpture already formed. */
  startAssembled?: boolean;
  /** Development overrides. */
  forceTier?: Tier;
  forceFallback?: boolean;
  forceReducedMotion?: boolean;
  onStats?: (stats: SceneStats) => void;
};

const query = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** The theme is an attribute on the page, set before paint and by the toggle. */
function useLightTheme() {
  return useSyncExternalStore(
    (notify) => {
      const observer = new MutationObserver(notify);
      observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
      return () => observer.disconnect();
    },
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
}

function detectTier(): Tier | "fallback" {
  if (!document.createElement("canvas").getContext("webgl")) return "fallback";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return pickTier({
    width: window.innerWidth,
    coarsePointer: window.matchMedia("(pointer: coarse)").matches,
    cores: nav.hardwareConcurrency,
    memory: nav.deviceMemory,
    saveData: nav.connection?.saveData,
  });
}

/** Client-only: load it with `next/dynamic` and `ssr: false`. Fills its parent. */
export default function FragmentedIdentity({
  labels,
  atlasUrl,
  posterUrl,
  lightAtlasUrl,
  lightPosterUrl,
  settings = defaultSettings,
  replayKey = 0,
  startAssembled = false,
  forceTier,
  forceFallback = false,
  forceReducedMotion = false,
  onStats,
}: FragmentedIdentityProps) {
  const root = useRef<HTMLDivElement>(null);
  const [detected] = useState(detectTier);
  const [dprLimit, setDprLimit] = useState<number | null>(null);
  /** Why the still image replaced the canvas: too slow, or WebGL failed or was lost. */
  const [lostBy, setLostBy] = useState<"fps" | "failure" | null>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabActive, setTabActive] = useState(() => !document.hidden);
  const [paused, setPaused] = useState(false);
  const [shatterKey, setShatterKey] = useState(0);
  const preferReduced = useReducedMotion();
  const light = useLightTheme() && !!lightAtlasUrl && !!lightPosterUrl;
  const reducedMotion = preferReduced || forceReducedMotion;
  const samples = useRef<number[]>([]);
  const frames = useRef(0);

  const tier = forceTier ?? detected;
  const fallback = forceFallback || lostBy !== null || tier === "fallback";
  const maxDpr = tier === "fallback" ? 1 : tiers[tier].maxDpr;
  const dpr = Math.min(window.devicePixelRatio, maxDpr, dprLimit ?? maxDpr);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry!.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(root.current!);
    const visibility = () => setTabActive(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  const still = paused || reducedMotion;
  const frameloop = !onScreen || !tabActive ? "never" : still ? "demand" : "always";

  const handleStats = useCallback(
    (stats: SceneStats) => {
      frames.current += Math.round(stats.fps / 2);
      root.current?.setAttribute("data-frames", String(frames.current));
      onStats?.(stats);
      // Judge four half-second samples, ignoring the first two seconds.
      samples.current.push(stats.fps);
      if (samples.current.length < 8) return;
      const recent = samples.current.slice(-4);
      samples.current.length = 4;
      const next = adaptDpr(stats.dpr, recent.reduce((a, b) => a + b, 0) / recent.length);
      if (next === "fallback") setLostBy((reason) => reason ?? "fps");
      else if (next !== stats.dpr) {
        samples.current.length = 0; // measure again at the new resolution
        setDprLimit(next);
      }
    },
    [onStats],
  );
  const handleFail = useCallback(() => setLostBy("failure"), []);

  return (
    <div
      ref={root}
      className="relative h-full w-full"
      data-mode={fallback ? "fallback" : "webgl"}
      data-glass={light ? "light" : "dark"}
      data-tier={tier}
      data-lost={lostBy ?? undefined}
      data-frameloop={fallback || reducedMotion ? "none" : frameloop}
    >
      {fallback || reducedMotion ? (
        // Blending lets the black of the image disappear into the page.
        // eslint-disable-next-line @next/next/no-img-element -- already a sized, compressed WebP
        <img src={light ? lightPosterUrl : posterUrl} alt="" className="m-auto h-[96%] w-[96%] translate-y-[2%] object-contain mix-blend-screen" />
      ) : (
        <SceneCanvas
          atlasUrl={light ? lightAtlasUrl! : atlasUrl}
          light={light}
          settings={settings}
          dpr={dpr}
          frameloop={frameloop}
          still={still}
          replayKey={replayKey}
          shatterKey={shatterKey}
          startAssembled={startAssembled}
          onStats={handleStats}
          onFail={handleFail}
        />
      )}
      {!fallback && !reducedMotion && (
        <div data-controls className="absolute right-4 bottom-4 flex gap-2">
          {/* The keyboard route to what a click on the sculpture does. */}
          <button
            type="button"
            aria-disabled={paused}
            onClick={() => !paused && setShatterKey((value) => value + 1)}
            className="flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-[#A8ADB5]/50 bg-[#171A21]/70 px-4 text-sm text-[#F5F5F5] backdrop-blur focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#72C7F0] aria-disabled:opacity-50"
          >
            <span aria-hidden="true">✦</span>
            {labels.shatter}
          </button>
          <button
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
            className="flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-[#A8ADB5]/50 bg-[#171A21]/70 px-4 text-sm text-[#F5F5F5] backdrop-blur focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#72C7F0]"
          >
            <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
            {paused ? labels.play : labels.pause}
          </button>
        </div>
      )}
    </div>
  );
}
