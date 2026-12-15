"use client";

import { useEffect } from "react";

const key = "console-note";

/** Easter egg for whoever opens the developer tools. Once per visit, not on every page. */
export function ConsoleNote({ message }: { message: string }) {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // Private mode: it may simply be said again.
    }
    console.info("%c◣ Fragmented Identity", "color:#72c7f0;background:#080a0f;font:600 14px monospace;padding:4px 8px");
    console.info(message);
  }, [message]);

  return null;
}
