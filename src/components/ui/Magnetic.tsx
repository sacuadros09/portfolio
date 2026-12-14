"use client";

/** How far, in pixels, a control may lean towards the pointer. */
const REACH = 6;

const wanted = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Lets its child lean towards a mouse pointer. Does nothing for touch or reduced motion. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const move = (event: React.PointerEvent<HTMLSpanElement>) => {
    const target = event.currentTarget.firstElementChild as HTMLElement | null;
    if (!target || !window.matchMedia(wanted).matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    target.style.translate = `${x * REACH * 2}px ${y * REACH * 2}px`;
    target.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
  };
  const leave = (event: React.PointerEvent<HTMLSpanElement>) => {
    (event.currentTarget.firstElementChild as HTMLElement | null)?.style.removeProperty("translate");
  };

  return (
    <span className="magnetic inline-flex" onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}
