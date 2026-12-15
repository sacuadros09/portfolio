"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";
import { scatter } from "@/lib/scatter";
import { personalMark } from "./mark";

const [, , width, height] = personalMark.viewBox.split(" ").map(Number) as [number, number, number, number];

/** Loose slivers that fly in and vanish into the mark. */
const slivers = 9;

const offset = (index: number, count: number, reach: number) => {
  const { x, y, rotate } = scatter(index, count);
  return {
    "--x": `${x * width * reach}px`,
    "--y": `${y * height * reach}px`,
    "--r": `${rotate}deg`,
    "--d": `${index * 0.07}s`,
  } as React.CSSProperties;
};

type Props = { className?: string; replayLabel: string; message: string };

/**
 * The closing motif: the personal mark gathering from its own pieces, once, when
 * it comes into view. It is plain SVG and CSS. Without scripts, or with reduced
 * motion, the finished mark is simply there. Replacing the logo means editing
 * `mark.ts`; nothing here depends on its shapes.
 *
 * Easter egg: activating it takes the mark apart and gathers it again, and after
 * a few times it reports that the model has converged.
 */
export function FragmentAssembly({ className = "", replayLabel, message }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const [plays, setPlays] = useState(0);

  const replay = () => {
    setPlays((count) => count + 1);
    const element = svg.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.dataset.state = "scattered";
    // Two frames: the scattered state must be painted before the way back starts.
    requestAnimationFrame(() => requestAnimationFrame(() => (element.dataset.state = "assembled")));
  };

  useEffect(() => {
    const element = svg.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry!.intersectionRatio >= 0.6) {
          // Already on screen when the page loaded: leave it as it is.
          if (!first) element.dataset.state = "assembled";
          observer.disconnect();
        } else {
          element.dataset.state = "scattered";
        }
        first = false;
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      <button type="button" aria-label={replayLabel} onClick={replay} className="rounded-full p-4">
        <svg ref={svg} viewBox={personalMark.viewBox} aria-hidden="true" data-state="assembled" className={`assembly ${className}`}>
          {Array.from({ length: slivers }, (_, i) => (
            <path
              key={i}
              className="assembly-sliver"
              d={`M${width / 2 - 2} ${height / 2}l5-${1 + (i % 3)}-2 ${3 + (i % 2)}Z`}
              style={offset(i, slivers, 2.1)}
            />
          ))}
          {personalMark.pieces.map((piece, i) => (
            <path
              key={piece.id}
              className={piece.accent ? "assembly-piece assembly-accent" : "assembly-piece"}
              d={piece.d}
              style={offset(i, personalMark.pieces.length, 1.3)}
            />
          ))}
        </svg>
      </button>
      {/* Always present, so it is announced when the words arrive and nothing shifts. */}
      <p role="status" className="min-h-5 font-mono text-xs text-muted">
        {plays >= motion.eggThreshold ? message : ""}
      </p>
    </div>
  );
}
