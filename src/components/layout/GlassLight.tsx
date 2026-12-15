"use client";

import { useEffect } from "react";
import { pointerEffects } from "@/lib/motion";

/**
 * Tells the card under a mouse where the pointer is, for its reflection. One
 * listener for the page, at most one update per frame; nothing on touch screens.
 */
export function GlassLight() {
  useEffect(() => {
    const media = window.matchMedia(pointerEffects);
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (!media.matches) return;
      const card = (event.target as Element).closest?.<HTMLElement>("[data-light]");
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
    };
  }, []);

  return null;
}
