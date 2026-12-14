export const themes = ["dark", "light"] as const;

export type Theme = (typeof themes)[number];

/** Dark is the art direction, so it is the default even on light systems. */
export const defaultTheme: Theme = "dark";

export const themeStorageKey = "theme";

/** Runs before the first paint so a saved theme never flashes. */
export const themeScript = `try{var t=localStorage.getItem("${themeStorageKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
