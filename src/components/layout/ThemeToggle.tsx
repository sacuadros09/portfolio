"use client";

import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { themeStorageKey, type Theme } from "@/lib/theme";

function toggle() {
  const root = document.documentElement;
  const next: Theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem(themeStorageKey, next);
  } catch {
    // Private mode: the choice simply lasts for this page.
  }
}

/** CSS picks the icon and name, so the server markup is right for both themes. */
export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-ink"
    >
      <span className="in-data-[theme=light]:hidden">
        <SunIcon />
        <span className="sr-only">{toLight}</span>
      </span>
      <span className="hidden in-data-[theme=light]:inline">
        <MoonIcon />
        <span className="sr-only">{toDark}</span>
      </span>
    </button>
  );
}
