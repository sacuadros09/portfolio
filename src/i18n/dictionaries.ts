import type { Locale } from "./config";

export const sectionIds = ["home", "experience", "projects", "stack", "about", "contact"] as const;

export type SectionId = (typeof sectionIds)[number];

export type Dictionary = {
  meta: { title: string; description: string };
  skipToContent: string;
  nav: Record<SectionId, string> & {
    label: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    toLight: string;
    toDark: string;
  };
  shell: { status: string; pending: string };
  notFound: { title: string; body: string; back: string };
};

// Shell copy only; section content is written and reviewed in later phases.
export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "Santiago Cuadros — Software Developer",
      description: "Portfolio of Santiago Cuadros, software developer.",
    },
    skipToContent: "Skip to content",
    nav: {
      label: "Main",
      home: "Home",
      experience: "Experience",
      projects: "Projects",
      stack: "Tech Stack",
      about: "About",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
    },
    shell: { status: "Portfolio under construction.", pending: "This section is coming soon." },
    notFound: {
      title: "Page not found",
      body: "The address does not match any page of this portfolio.",
      back: "Back to home",
    },
  },
  es: {
    meta: {
      title: "Santiago Cuadros — Desarrollador de software",
      description: "Portafolio de Santiago Cuadros, desarrollador de software.",
    },
    skipToContent: "Saltar al contenido",
    nav: {
      label: "Principal",
      home: "Inicio",
      experience: "Experiencia",
      projects: "Proyectos",
      stack: "Tecnologías",
      about: "Sobre mí",
      contact: "Contacto",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      language: "Idioma",
      toLight: "Cambiar a tema claro",
      toDark: "Cambiar a tema oscuro",
    },
    shell: { status: "Portafolio en construcción.", pending: "Esta sección llegará pronto." },
    notFound: {
      title: "Página no encontrada",
      body: "La dirección no corresponde a ninguna página de este portafolio.",
      back: "Volver al inicio",
    },
  },
};
