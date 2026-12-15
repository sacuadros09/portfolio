import type { ExperienceKind } from "@/content/experience";
import type { ProjectStatus } from "@/content/projects";
import type { CategoryId } from "@/content/stack";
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
    shatter: string;
  };
  experience: {
    intro: string;
    present: string;
    technologies: string;
    kinds: Record<ExperienceKind, string>;
  };
  projects: {
    intro: string;
    featured: string;
    status: Record<ProjectStatus, string>;
    technologies: string;
    proposed: string;
    conceptual: string;
    sculpture: string;
    preview: string;
    close: string;
    caseStudy: string;
    back: string;
    next: string;
    repository: string;
    demo: string;
    newTab: string;
    plannedNote: string;
    pendingBuilding: string;
    pendingPlanned: string;
    sections: Record<
      | "overview" | "problem" | "contribution" | "scope" | "plannedScope" | "stack"
      | "decisions" | "architecture" | "challenges" | "results" | "pending",
      string
    >;
  };
  stack: { intro: string; learning: string; categories: Record<CategoryId, string> };
  about: { intro: string; education: string; now: string; edge: string; offScreen: string; languages: string };
  contact: {
    headline: string;
    text: string;
    links: string;
    email: string;
    github: string;
    linkedin: string;
    cv: string;
    newTab: string;
    pending: string;
  };
  footer: { role: string; top: string };
  eggs: { reassemble: string; converged: string; console: string };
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
      shatter: "Shatter",
    },
    experience: {
      intro: "Development, design and AI roles, most recent first.",
      present: "Present",
      technologies: "Technologies",
      kinds: { fellowship: "Fellowship", internship: "Internship", developer: "Development role" },
    },
    projects: {
      "intro": "What I am building now and what I plan to build next.",
      "featured": "Featured",
      "status": {
        "in-development": "In development",
        "planned": "Planned"
      },
      "technologies": "Technologies",
      "proposed": "Proposed stack",
      "conceptual": "Conceptual artwork",
      "sculpture": "Sculpture from this site",
      "preview": "Quick preview",
      "close": "Close",
      "caseStudy": "Case study",
      "back": "Back to projects",
      "next": "Next project",
      "repository": "GitHub",
      "demo": "Live demo",
      "newTab": "opens in a new tab",
      "plannedNote": "Planned project: nothing has been built yet. This page describes the intention.",
      "pendingBuilding": "These parts will be written as the project advances:",
      "pendingPlanned": "These parts will exist once the project is built:",
      "sections": {
        "overview": "Overview",
        "problem": "Problem",
        "contribution": "Contribution",
        "scope": "What it covers",
        "plannedScope": "Planned scope",
        "stack": "Stack",
        "decisions": "Technical decisions",
        "architecture": "Architecture",
        "challenges": "Challenges",
        "results": "Results",
        "pending": "To be documented"
      }
    },
    stack: {
      "intro": "What I work with, and what I am learning now.",
      "learning": "Learning now",
      "categories": {
        "frontend": "Frontend",
        "ai": "AI & Machine Learning",
        "backend": "Backend & Databases",
        "agents": "Agent & Context Engineering",
        "design": "Design & Prototyping",
        "testing": "Development & Testing"
      }
    },
    about: {
      "intro": "Design first, then code, now artificial intelligence.",
      "education": "Education",
      "now": "Now",
      "edge": "What design adds",
      "offScreen": "Off screen",
      "languages": "Languages"
    },
    contact: {
      "headline": "Let’s build something worth using.",
      "text": "I am open to software development and junior AI and machine learning opportunities, and to collaborations.",
      "links": "Contact links",
      "email": "Send an email",
      "github": "GitHub",
      "linkedin": "LinkedIn",
      "cv": "Download CV",
      "newTab": "opens in a new tab",
      "pending": "Public contact details are being confirmed."
    },
    eggs: {
      "reassemble": "Reassemble the mark",
      "converged": "Loss: 0.00. Identity converged.",
      "console": "You read the console, so you probably build things too. Hint: the mark at the very end can be taken apart."
    },
    footer: {
      "role": "Software Developer · AI & Machine Learning Fellow",
      "top": "Back to top"
    },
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
      shatter: "Fragmentar",
    },
    experience: {
      intro: "Experiencia en desarrollo, diseño e IA, de lo más reciente a lo anterior.",
      present: "Actual",
      technologies: "Tecnologías",
      kinds: { fellowship: "Fellowship", internship: "Práctica", developer: "Rol de desarrollo" },
    },
    projects: {
      "intro": "Lo que estoy construyendo y lo que planeo construir.",
      "featured": "Destacado",
      "status": {
        "in-development": "En desarrollo",
        "planned": "Planeado"
      },
      "technologies": "Tecnologías",
      "proposed": "Stack propuesto",
      "conceptual": "Ilustración conceptual",
      "sculpture": "Escultura de este sitio",
      "preview": "Vista rápida",
      "close": "Cerrar",
      "caseStudy": "Caso de estudio",
      "back": "Volver a proyectos",
      "next": "Siguiente proyecto",
      "repository": "GitHub",
      "demo": "Demo en vivo",
      "newTab": "se abre en una pestaña nueva",
      "plannedNote": "Proyecto planeado: todavía no hay nada construido. Esta página describe la intención.",
      "pendingBuilding": "Estas partes se escribirán a medida que avance el proyecto:",
      "pendingPlanned": "Estas partes existirán cuando el proyecto se construya:",
      "sections": {
        "overview": "Resumen",
        "problem": "Problema",
        "contribution": "Contribución",
        "scope": "Qué abarca",
        "plannedScope": "Alcance planeado",
        "stack": "Stack",
        "decisions": "Decisiones técnicas",
        "architecture": "Arquitectura",
        "challenges": "Retos",
        "results": "Resultados",
        "pending": "Por documentar"
      }
    },
    stack: {
      "intro": "Con qué trabajo y qué estoy aprendiendo ahora.",
      "learning": "Aprendiendo ahora",
      "categories": {
        "frontend": "Frontend",
        "ai": "IA y Machine Learning",
        "backend": "Backend y bases de datos",
        "agents": "Agent y Context Engineering",
        "design": "Diseño y prototipado",
        "testing": "Desarrollo y pruebas"
      }
    },
    about: {
      "intro": "Primero el diseño, después el código y ahora la inteligencia artificial.",
      "education": "Formación",
      "now": "Ahora",
      "edge": "Lo que aporta el diseño",
      "offScreen": "Fuera de la pantalla",
      "languages": "Idiomas"
    },
    contact: {
      "headline": "Construyamos algo que valga la pena usar.",
      "text": "Estoy abierto a oportunidades en desarrollo de software y en IA y machine learning a nivel junior, y a colaboraciones.",
      "links": "Enlaces de contacto",
      "email": "Escríbeme",
      "github": "GitHub",
      "linkedin": "LinkedIn",
      "cv": "Descargar CV",
      "newTab": "se abre en una pestaña nueva",
      "pending": "Los datos de contacto públicos están por confirmar."
    },
    eggs: {
      "reassemble": "Volver a ensamblar la marca",
      "converged": "Pérdida: 0,00. Identidad convergida.",
      "console": "Si miras la consola, seguro que tú también construyes cosas. Pista: la marca del final se puede desarmar."
    },
    footer: {
      "role": "Desarrollador de Software · AI & Machine Learning Fellow",
      "top": "Volver arriba"
    },
    notFound: {
      title: "Página no encontrada",
      body: "La dirección no corresponde a ninguna página de este portafolio.",
      back: "Volver al inicio",
    },
  },
};
