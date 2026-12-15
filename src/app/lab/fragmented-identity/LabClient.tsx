"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { Tier } from "@/lib/quality";
import { defaultSettings, type SceneStats } from "@/scene/settings";

// Development tool: its Spanish labels are intentionally not in the dictionaries.
const FragmentedIdentity = dynamic(() => import("@/scene/FragmentedIdentity"), { ssr: false });

const labels = { pause: "Pausar", play: "Reanudar", shatter: "Fragmentar" };

const sliders = [
  { key: "brightness", label: "Brillo", min: 0.6, max: 1.5, step: 0.05 },
  { key: "glint", label: "Destello de luz", min: 0, max: 2, step: 0.1 },
  { key: "float", label: "Flotación", min: 0, max: 3, step: 0.1 },
  { key: "detachEvery", label: "Desprendimiento (s, 0 = no)", min: 0, max: 12, step: 0.5 },
  { key: "pointer", label: "Fuerza del cursor", min: 0, max: 2.5, step: 0.1 },
  { key: "parallax", label: "Profundidad (paralaje)", min: 0, max: 2.5, step: 0.1 },
  { key: "tilt", label: "Giro hacia el puntero", min: 0, max: 2.5, step: 0.1 },
] as const;

type Props = {
  tier?: Tier;
  fallback: boolean;
  reduced: boolean;
  panel: boolean;
};

export default function LabClient(initial: Props) {
  const [settings, setSettings] = useState(defaultSettings);
  const [tier, setTier] = useState<Tier | undefined>(initial.tier);
  const [fallback, setFallback] = useState(initial.fallback);
  const [reduced, setReduced] = useState(initial.reduced);
  const [replayKey, setReplayKey] = useState(0);
  const [stats, setStats] = useState<SceneStats | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <main>
      <section
        aria-label="Prototipo"
        className="relative h-svh overflow-hidden bg-[#080A0F]"
      >
        <h1 className="sr-only">Prototipo Fragmented Identity</h1>
        <FragmentedIdentity
          labels={labels}
          atlasUrl="/fragmented-identity/atlas.webp"
          posterUrl="/fragmented-identity/poster.webp"
          settings={settings}
          replayKey={replayKey}
          forceTier={tier}
          forceFallback={fallback}
          forceReducedMotion={reduced}
          onStats={setStats}
        />

        {initial.panel && (
          <div className="absolute top-4 left-4 w-72 max-w-[calc(100%-2rem)] rounded-2xl border border-white/10 bg-[#171A21]/80 p-3 text-xs backdrop-blur">
            <div className="flex gap-2">
              <button type="button" className="min-h-11 flex-1 rounded-lg border border-white/20" onClick={() => setReplayKey((k) => k + 1)}>
                Repetir ensamblaje
              </button>
              <button type="button" aria-expanded={open} className="min-h-11 rounded-lg border border-white/20 px-3" onClick={() => setOpen(!open)}>
                Ajustes
              </button>
            </div>

            {open && (
              <div className="mt-3 flex flex-col gap-2">
                <label className="flex items-center justify-between gap-2">
                  Calidad
                  <select
                    className="rounded bg-[#080A0F] p-2"
                    value={tier ?? ""}
                    onChange={(e) => setTier((e.target.value || undefined) as Tier | undefined)}
                  >
                    <option value="">Automática</option>
                    <option value="high">Alta</option>
                    <option value="medium">Media</option>
                    <option value="low">Baja</option>
                  </select>
                </label>
                {sliders.map((slider) => (
                  <label key={slider.key} className="flex flex-col">
                    <span className="flex justify-between">
                      {slider.label} <span>{settings[slider.key]}</span>
                    </span>
                    <input
                      type="range"
                      min={slider.min}
                      max={slider.max}
                      step={slider.step}
                      value={settings[slider.key]}
                      onChange={(e) => setSettings({ ...settings, [slider.key]: Number(e.target.value) })}
                    />
                  </label>
                ))}
                <label className="flex gap-2">
                  <input type="checkbox" checked={reduced} onChange={(e) => setReduced(e.target.checked)} />
                  Simular movimiento reducido
                </label>
                <label className="flex gap-2">
                  <input type="checkbox" checked={fallback} onChange={(e) => setFallback(e.target.checked)} />
                  Forzar fallback 2D
                </label>
              </div>
            )}

            <p className="mt-3 font-mono text-[#A8ADB5]" data-testid="stats">
              {stats
                ? `${stats.fps.toFixed(0)} FPS · ${stats.calls} draw · ${stats.triangles} tri · ${stats.fragments} piezas · DPR ${stats.dpr}`
                : "sin datos"}
            </p>
          </div>
        )}
      </section>

      <section className="flex h-svh items-center justify-center text-sm text-[#A8ADB5]">
        Zona de desplazamiento para comprobar que la escena se pausa fuera de la vista.
      </section>
    </main>
  );
}
