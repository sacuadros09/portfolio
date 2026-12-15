import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;

/** Only what the CV states: a fellowship, an internship, or a development role. */
export type ExperienceKind = "fellowship" | "internship" | "developer";

export type Experience = {
  id: string;
  organization: string;
  /** Project or unit inside the organisation, when the CV names one. */
  project?: string;
  kind: ExperienceKind;
  role: Text;
  location: Text;
  /** Year and month, "2026-11". */
  start: string;
  /** `null` while it is ongoing. */
  end: string | null;
  summary: Text;
  contributions: readonly Text[];
  technologies: readonly string[];
};

const remote: Text = { en: "Remote", es: "Remoto" };
const cali: Text = { en: "Cali, Colombia", es: "Cali, Colombia" };

// Transcribed from the owner's English and Spanish CVs; change it only with them.
// Order is by professional relevance (the owner's choice), not by date: the ongoing
// fellowship first, then the two development roles, then the internship.
export const experience: readonly Experience[] = [
  {
    id: "anyone-ai",
    organization: "Anyone AI",
    kind: "fellowship",
    role: { en: "AI & Machine Learning Fellow", es: "AI & Machine Learning Fellow" },
    location: remote,
    start: "2026-11",
    end: null,
    summary: {
      en: "Applied Agent Engineering and Context Engineering using Claude Code, custom rules, skills, automated testing, and open-source software development.",
      es: "Apliqué técnicas de Agent Engineering y Context Engineering utilizando Claude Code, reglas personalizadas, skills, pruebas automatizadas y desarrollo de software de código abierto.",
    },
    contributions: [
      {
        en: "Developed components of a fintech AI pipeline for credit risk prediction, NLP-based intent classification, and automated LLM evaluation.",
        es: "Desarrollé componentes de un pipeline de inteligencia artificial para el sector fintech, orientado a la predicción de riesgo crediticio, clasificación de intenciones mediante NLP y evaluación automatizada de LLMs.",
      },
    ],
    technologies: ["Python", "PyTorch", "Scikit-learn", "Hugging Face", "Git", "Pytest", "Claude Code"],
  },
  {
    id: "icesi",
    organization: "Universidad Icesi",
    project: "Reporte Donante",
    kind: "developer",
    role: { en: "Frontend Developer", es: "Desarrollador Frontend" },
    location: cali,
    start: "2025-09",
    end: "2026-01",
    summary: {
      en: "Developed a web application using React, Vite, and TypeScript for managing and visualizing scholarship recipient information.",
      es: "Desarrollé una aplicación web utilizando React, Vite y TypeScript para gestionar y visualizar la información de los estudiantes beneficiarios de becas.",
    },
    contributions: [
      {
        en: "Implemented Excel file processing and dynamic data mapping to streamline data management.",
        es: "Implementé el procesamiento de archivos Excel y el mapeo dinámico de datos para optimizar la gestión de la información.",
      },
      {
        en: "Built reusable components using Tailwind CSS, ensuring code maintainability and interface consistency.",
        es: "Desarrollé componentes reutilizables utilizando Tailwind CSS, garantizando la mantenibilidad del código y la consistencia de la interfaz.",
      },
      {
        en: "Implemented functionality for generating personalized student reports and profiles.",
        es: "Implementé funcionalidades para la generación de reportes y perfiles personalizados de los estudiantes.",
      },
    ],
    technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
  {
    id: "innlab",
    organization: "InnLab",
    kind: "developer",
    role: { en: "Backend & Frontend Developer", es: "Desarrollador Backend y Frontend" },
    location: cali,
    start: "2025-02",
    end: "2025-12",
    summary: {
      en: "Developed features for an interactive business assessment platform that dynamically generates customized results based on user responses.",
      es: "Desarrollé funcionalidades para una plataforma interactiva de diagnóstico empresarial que genera dinámicamente resultados personalizados según las respuestas de los usuarios.",
    },
    contributions: [
      {
        en: "Integrated authentication and session management using Supabase.",
        es: "Integré sistemas de autenticación y gestión de sesiones utilizando Supabase.",
      },
      {
        en: "Implemented automated Excel report generation, file downloads, and email delivery.",
        es: "Implementé la generación automatizada de reportes en Excel, descarga de archivos y envío de resultados por correo electrónico.",
      },
      {
        en: "Developed reusable components and implemented a design system focused on accessibility and consistency.",
        es: "Desarrollé componentes reutilizables e implementé un sistema de diseño enfocado en la accesibilidad y la consistencia.",
      },
    ],
    technologies: ["React", "Supabase", "Tailwind CSS", "JavaScript", "Figma"],
  },
  {
    id: "sperientia",
    organization: "Sperientia / Rhinosight",
    kind: "internship",
    role: { en: "Multimedia Solutions Designer Apprentice", es: "Practicante de Diseño de Soluciones Multimedia" },
    location: remote,
    start: "2025-12",
    end: "2026-06",
    summary: {
      en: "Created and edited multimedia content for corporate projects, integrating audiovisual resources and generative AI tools.",
      es: "Creé y edité contenido multimedia para proyectos corporativos, integrando recursos audiovisuales y herramientas de inteligencia artificial generativa.",
    },
    contributions: [
      {
        en: "Designed digital interfaces and visual assets to support corporate products, services, and internal processes.",
        es: "Diseñé interfaces digitales y recursos visuales para apoyar productos, servicios y procesos internos de la empresa.",
      },
    ],
    technologies: ["Figma", "Adobe Premiere Pro", "After Effects", "Illustrator", "Flow", "ElevenLabs"],
  },
];
