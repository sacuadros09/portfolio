import type { Locale } from "./config";

export type Dictionary = {
  meta: { title: string; description: string };
  placeholder: { status: string };
};

// Placeholder copy for the scaffold; final copy is reviewed in later phases.
export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "Santiago Cuadros — Software Developer",
      description: "Portfolio of Santiago Cuadros, software developer.",
    },
    placeholder: { status: "Portfolio under construction." },
  },
  es: {
    meta: {
      title: "Santiago Cuadros — Desarrollador de software",
      description: "Portafolio de Santiago Cuadros, desarrollador de software.",
    },
    placeholder: { status: "Portafolio en construcción." },
  },
};
