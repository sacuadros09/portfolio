import type { ExperienceKind } from "@/content/experience";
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
  hero: {
    greeting: string;
    title: string;
    role: string;
    description: string;
    viewProjects: string;
    downloadCv: string;
    links: string;
    email: string;
    newTab: string;
    pause: string;
    play: string;
  };
  experience: {
    intro: string;
    present: string;
    technologies: string;
    kinds: Record<ExperienceKind, string>;
  };
  shell: { pending: string };
  notFound: { title: string; body: string; back: string };
};

// Shell copy only; section content is written and reviewed in later phases.
export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "Santiago Cuadros — Software Developer",
      description: "Santiago Cuadros, software developer and AI & Machine Learning Fellow at Anyone AI.",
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
    hero: {
      greeting: "Hi, I'm Santiago Cuadros.",
      title: "Software Developer.",
      role: "AI & Machine Learning Fellow at Anyone AI",
      description:
        "I work across frontend and backend, come from interactive media design, and am now specializing in AI and machine learning.",
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      links: "Profiles and contact",
      email: "Email",
      newTab: "opens in a new tab",
      pause: "Pause",
      play: "Play",
    },
    experience: {
      intro: "Development, design and AI roles, most recent first.",
      present: "Present",
      technologies: "Technologies",
      kinds: { fellowship: "Fellowship", internship: "Internship", developer: "Development role" },
    },
    shell: { pending: "This section is coming soon." },
    notFound: {
      title: "Page not found",
      body: "The address does not match any page of this portfolio.",
      back: "Back to home",
    },
  },
  es: {
    meta: {
      title: "Santiago Cuadros — Desarrollador de software",
      description: "Santiago Cuadros, desarrollador de software y Fellow de IA y Machine Learning en Anyone AI.",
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
    hero: {
      greeting: "Hola, soy Santiago Cuadros.",
      title: "Desarrollador de software.",
      role: "Fellow de IA y Machine Learning en Anyone AI",
      description:
        "Trabajo en frontend y backend, vengo del diseño de medios interactivos y ahora me especializo en IA y machine learning.",
      viewProjects: "Ver proyectos",
      downloadCv: "Descargar CV",
      links: "Perfiles y contacto",
      email: "Correo",
      newTab: "se abre en una pestaña nueva",
      pause: "Pausar",
      play: "Reanudar",
    },
    experience: {
      intro: "Experiencia en desarrollo, diseño e IA, de lo más reciente a lo anterior.",
      present: "Actual",
      technologies: "Tecnologías",
      kinds: { fellowship: "Fellowship", internship: "Práctica", developer: "Rol de desarrollo" },
    },
    shell: { pending: "Esta sección llegará pronto." },
    notFound: {
      title: "Página no encontrada",
      body: "La dirección no corresponde a ninguna página de este portafolio.",
      back: "Volver al inicio",
    },
  },
};
