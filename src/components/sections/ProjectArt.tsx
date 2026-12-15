import type { ArtKind, Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";

const faint = "var(--line-strong)";
const ice = "var(--accent)";
const ink = "var(--ink)";

/** A sea chart: a pitch circle, a grid and ships cut like shards. */
function Battleship() {
  const columns = Array.from({ length: 38 }, (_, i) => -392 + i * 32);
  const rows = Array.from({ length: 16 }, (_, i) => -90 + i * 32);
  return (
    <>
      <g stroke={faint} strokeOpacity="0.45" fill="none">
        {columns.map((x) => (
          <path key={x} d={`M${x} -100V400`} />
        ))}
        {rows.map((y) => (
          <path key={y} d={`M-400 ${y}H800`} />
        ))}
      </g>
      <g className="art-back" fill="none" stroke={ice} strokeOpacity="0.55" strokeWidth="1.5">
        <circle cx="200" cy="150" r="78" />
        <circle cx="200" cy="150" r="3" fill={ice} />
        <path d="M200 -100V400" strokeDasharray="3 7" />
      </g>
      <g className="art-front">
        <path d="M74 92 168 82l14 16-102 12Z" fill={ice} fillOpacity="0.85" />
        <path d="M250 196h100l-16 22h-70Z" fill={ink} fillOpacity="0.85" />
        <path d="m286 66 30-4 6 62-22 8Z" fill={ice} fillOpacity="0.35" />
        <path d="m104 208 22-4 8 66-18 4Z" fill={ink} fillOpacity="0.3" />
        <g stroke={ink} strokeWidth="2">
          <path d="m218 104 14 14m0-14-14 14" />
          <path d="m150 176 14 14m0-14-14 14" strokeOpacity="0.5" />
        </g>
        <circle cx="264" cy="108" r="9" fill="none" stroke={ice} strokeWidth="2" />
      </g>
    </>
  );
}

/** Sources converging on a written page. */
function Research() {
  const nodes = [
    [44, 62],
    [92, 150],
    [52, 238],
    [150, 40],
    [160, 262],
    [168, 150],
  ] as const;
  return (
    <>
      <g className="art-back" stroke={faint} fill="none">
        {nodes.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}C${x + 60} ${y} 200 150 262 150`} />
        ))}
        <path d="M44 62 150 40M92 150h76M52 238l108 24" strokeDasharray="2 5" />
      </g>
      <g className="art-front">
        {nodes.map(([x, y], i) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={i === 5 ? 9 : 5} fill={i % 2 ? ink : ice} />
        ))}
        <path d="M262 70h76l26 28v132H262Z" fill={ice} fillOpacity="0.1" stroke={ice} />
        <path d="M338 70v28h26" fill="none" stroke={ice} />
        <path d="M280 120h50M280 140h66M280 160h58M280 180h66M280 200h38" stroke={ink} strokeOpacity="0.6" strokeWidth="4" />
      </g>
    </>
  );
}

/** Rings and a pulse: rhythm, without pretending to show measurements. */
function FitMind() {
  return (
    <>
      <g className="art-back" fill="none" strokeLinecap="round" strokeWidth="12">
        <path d="M200 52a98 98 0 1 1-85 147" stroke={ice} strokeOpacity="0.9" />
        <path d="M200 80a70 70 0 1 1-70 70" stroke={ink} strokeOpacity="0.55" />
        <path d="M200 108a42 42 0 1 1-36 63" stroke={ice} strokeOpacity="0.4" />
      </g>
      <path className="art-front" d="M-400 232h530l16-28 20 58 22-96 20 66h592" fill="none" stroke={ice} strokeWidth="2" />
    </>
  );
}

/** A lens over scattered points and the bars they become. */
function DataLens() {
  const points = [
    [48, 214], [70, 176], [96, 196], [118, 140], [138, 168], [164, 118],
    [188, 132], [206, 92], [232, 108], [252, 70], [84, 236], [176, 188],
  ] as const;
  return (
    <>
      <g className="art-back">
        <path d="M30 40v220h350" stroke={faint} fill="none" />
        {[96, 132, 74, 168, 120].map((height, i) => (
          <rect key={i} x={230 + i * 28} y={260 - height} width="16" height={height} fill={i % 2 ? ink : ice} fillOpacity="0.28" />
        ))}
        {points.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={ink} fillOpacity="0.7" />
        ))}
        <path d="M40 232 270 66" stroke={ice} strokeDasharray="4 6" />
      </g>
      <g className="art-front" stroke={ice}>
        <circle cx="170" cy="140" r="66" strokeWidth="2" fill={ice} fillOpacity="0.08" />
        <path d="m218 188 50 50" strokeWidth="8" strokeLinecap="round" />
        <path d="M128 112a50 50 0 0 1 40-24" fill="none" stroke={ink} strokeOpacity="0.8" strokeWidth="3" />
      </g>
    </>
  );
}

const drawings: Record<Exclude<ArtKind, "sculpture">, () => React.ReactNode> = {
  battleship: Battleship,
  research: Research,
  fitmind: FitMind,
  datalens: DataLens,
};

type Props = {
  project: Project;
  locale: Locale;
  /** Says what the picture is, so it is never taken for a screenshot. */
  caption: string;
  className?: string;
};

// Drawings are fitted whole; grids and lines run past the frame to fill any shape.

/** Always a dark stage: the glass of the sculpture needs it, in either theme. */
export function ProjectArt({ project, locale, caption, className = "" }: Props) {
  const Drawing = project.art === "sculpture" ? null : drawings[project.art];
  return (
    <figure
      data-theme="dark"
      style={{ viewTransitionName: `art-${project.slug}`, viewTransitionClass: "art" }}
      className={`project-art relative overflow-hidden bg-canvas text-ink ${className}`}
    >
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- already a sized, compressed WebP
        <img src={project.image.src} alt={project.image.alt[locale]} loading="lazy" className="art-front absolute inset-0 size-full object-contain py-3 mix-blend-screen" />
      ) : (
        Drawing && (
          <svg aria-hidden="true" viewBox="0 -12 400 336" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 size-full">
            <Drawing />
          </svg>
        )
      )}
      <figcaption className="absolute bottom-3 left-3 rounded-md bg-canvas/85 px-2 py-1 font-mono text-[0.6875rem] text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
