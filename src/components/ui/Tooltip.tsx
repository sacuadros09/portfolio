"use client";

import { cloneElement, useId, useRef, useState, type ReactElement } from "react";

type Props = {
  text: string;
  children: ReactElement<{ "aria-describedby"?: string }>;
};

/** Nudges the tooltip inwards when centring it would push it off screen. */
function keepOnScreen(tooltip: HTMLElement) {
  tooltip.style.marginLeft = "0px";
  const { left, right } = tooltip.getBoundingClientRect();
  const limit = document.documentElement.clientWidth - 8;
  tooltip.style.marginLeft = `${Math.max(8 - left, Math.min(0, limit - right))}px`;
}

/** Extra hint on hover or focus. Escape hides it; never the only way to learn something. */
export function Tooltip({ text, children }: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const bubble = useRef<HTMLSpanElement>(null);
  const show = () => {
    if (bubble.current) keepOnScreen(bubble.current);
    setOpen(true);
  };

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={show}
      onPointerLeave={() => setOpen(false)}
      onFocus={show}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      {cloneElement(children, { "aria-describedby": id })}
      {/* The padding bridges the gap, so the pointer can move onto the tooltip. */}
      <span
        ref={bubble}
        className={`absolute bottom-full left-1/2 z-10 w-max max-w-56 -translate-x-1/2 pb-2 transition-opacity duration-150 ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <span id={id} role="tooltip" className="block rounded-lg border border-line bg-surface px-3 py-1.5 text-center text-xs text-ink shadow-glass">
          {text}
        </span>
      </span>
    </span>
  );
}
