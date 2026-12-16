"use client";

import { useLayoutEffect } from "react";
import { introScript } from "@/lib/intro";
import { languageScript } from "@/lib/language";
import { themeScript, themeStorageKey } from "@/lib/theme";

/**
 * Applies the saved theme before the first paint, and makes the language links work before React does. Pages React renders in the
 * browser, such as the 404, never run inline scripts, so an effect repeats it.
 */
export function ThemeScript() {
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(themeStorageKey);
      if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
    } catch {
      // Private mode: keep the default.
    }
  }, []);

  return (
    <script
      // Executable in the server HTML, inert data when React creates it (see the Next.js guide).
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript + ";" + introScript + ";" + languageScript }}
    />
  );
}
