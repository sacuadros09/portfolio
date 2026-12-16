import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;

export type ProjectStatus = "in-development" | "planned";

/** Composition drawn when there is no real image. */
export type ArtKind = "battleship" | "research" | "fitmind" | "datalens" | "sculpture";

export type CaseStudy = {
  overview: Text;
  problem?: Text;
  contribution?: Text;
  /** What the project covers or, for planned work, is meant to cover. */
  scope: readonly Text[];
  decisions?: readonly Text[];
  architecture?: Text;
  challenges?: readonly Text[];
  /** Only verified results. */
  results?: readonly Text[];
};

/** Which actions of a project are open to visitors. Each one is switched on independently. */
export type ProjectAvailability = {
  /** The "Quick preview" modal. */
  preview: boolean;
  /** The "Case study" page: while false it is not built, so it answers 404 and is not in the sitemap. */
  caseStudy: boolean;
};

export type Project = {
  slug: string;
  title: Text;
  status: ProjectStatus;
  /** Owner decision (phase 9): every action is closed until the owner opens it, project by project. */
  availability: ProjectAvailability;
  featured?: boolean;
  /** Keeps a project off the site without deleting it. */
  hidden?: boolean;
  summary: Text;
  /** For planned projects these are proposals: nothing is built with them yet. */
  technologies: readonly string[];
  art: ArtKind;
  /** A real, approved image under public/ replaces the drawn composition. */
  image?: { src: string; alt: Text };
  links?: { repository?: string; demo?: string };
  caseStudy: CaseStudy;
};

/** Set HIDE_PLANNED_PROJECTS=1 at build time to publish only work in progress. */
const showPlanned = process.env.HIDE_PLANNED_PROJECTS !== "1";

export const allProjects: readonly Project[] = [
  {
    slug: "batalla-naval-futbolera",
    title: { en: "Batalla Naval Futbolera", es: "Batalla Naval Futbolera" },
    status: "in-development",
    availability: { preview: false, caseStudy: false },
    featured: true,
    art: "battleship",
    summary: {
      en: "A local two-player battleship game built around football trivia.",
      es: "Un juego de batalla naval para dos jugadores en un mismo dispositivo, con trivia de fútbol.",
    },
    technologies: ["React", "TypeScript", "Zustand", "Vitest"],
    caseStudy: {
      overview: {
        en: "Batalla Naval Futbolera brings football trivia to the classic game of battleship, for two players sharing one device. It is still being developed.",
        es: "Batalla Naval Futbolera lleva la trivia de fútbol al clásico juego de batalla naval, para dos jugadores que comparten un dispositivo. Sigue en desarrollo.",
      },
      scope: [
        { en: "Local play for two people", es: "Partidas locales para dos personas" },
        { en: "Football trivia", es: "Trivia de fútbol" },
        { en: "Battleship gameplay", es: "Juego de batalla naval" },
      ],
    },
  },
  {
    slug: "ai-research-agent",
    title: { en: "AI Research Agent", es: "Agente de investigación con IA" },
    status: "planned",
    availability: { preview: false, caseStudy: false },
    art: "research",
    summary: {
      en: "An agent meant to research on its own: retrieve documents, use tools and write reports.",
      es: "Un agente pensado para investigar por su cuenta: recuperar documentos, usar herramientas y redactar informes.",
    },
    technologies: ["Python", "LangGraph", "RAG", "LLMs"],
    caseStudy: {
      overview: {
        en: "A planned agent that takes a research question, gathers documents, uses tools and returns a written report.",
        es: "Un agente planeado que recibe una pregunta de investigación, reúne documentos, usa herramientas y entrega un informe escrito.",
      },
      scope: [
        { en: "Autonomous research", es: "Investigación autónoma" },
        { en: "Document retrieval", es: "Recuperación de documentos" },
        { en: "Tool usage", es: "Uso de herramientas" },
        { en: "Report generation", es: "Generación de informes" },
      ],
    },
  },
  {
    slug: "fitmind-ai",
    title: { en: "FitMind AI", es: "FitMind AI" },
    status: "planned",
    availability: { preview: false, caseStudy: false },
    art: "fitmind",
    summary: {
      en: "A fitness and nutrition platform with AI workout recommendations and progress tracking.",
      es: "Una plataforma de entrenamiento y nutrición con recomendaciones de ejercicio por IA y seguimiento del progreso.",
    },
    technologies: ["Next.js", "Python", "FastAPI", "PostgreSQL"],
    caseStudy: {
      overview: {
        en: "A planned platform that brings training, nutrition and progress together, with recommendations supported by AI.",
        es: "Una plataforma planeada que reúne entrenamiento, nutrición y progreso, con recomendaciones apoyadas en IA.",
      },
      scope: [
        { en: "Fitness and nutrition", es: "Entrenamiento y nutrición" },
        { en: "Workout recommendations", es: "Recomendaciones de ejercicio" },
        { en: "Progress tracking", es: "Seguimiento del progreso" },
      ],
    },
  },
  {
    slug: "datalens-ai",
    title: { en: "DataLens AI", es: "DataLens AI" },
    status: "planned",
    availability: { preview: false, caseStudy: false },
    art: "datalens",
    summary: {
      en: "Data analysis, visualisation and machine learning for CSV and Excel files.",
      es: "Análisis de datos, visualización y machine learning para archivos CSV y Excel.",
    },
    technologies: ["Python", "Pandas", "Scikit-learn", "React"],
    caseStudy: {
      overview: {
        en: "A planned platform where someone uploads a spreadsheet and explores it through analysis, charts and machine learning models.",
        es: "Una plataforma planeada en la que se carga una hoja de datos y se explora con análisis, gráficos y modelos de machine learning.",
      },
      scope: [
        { en: "CSV and Excel files", es: "Archivos CSV y Excel" },
        { en: "Data analysis and visualisation", es: "Análisis y visualización de datos" },
        { en: "Machine learning", es: "Machine learning" },
      ],
    },
  },
  {
    slug: "fragmented-identity",
    title: { en: "Fragmented Identity — Portfolio", es: "Fragmented Identity — Portafolio" },
    status: "in-development",
    availability: { preview: false, caseStudy: false },
    art: "sculpture",
    image: {
      src: "/fragmented-identity/poster.webp",
      alt: {
        en: "Glass fragments forming an abstract bust, the sculpture of this site",
        es: "Fragmentos de cristal que forman un busto abstracto, la escultura de este sitio",
      },
    },
    summary: {
      en: "This site: a bilingual portfolio built around an animated sculpture of glass fragments.",
      es: "Este sitio: un portafolio bilingüe construido alrededor de una escultura animada de fragmentos de cristal.",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WebGL", "Motion", "Vitest", "Playwright"],
    caseStudy: {
      overview: {
        en: "A personal portfolio in English and Spanish, with its own design system and a signature animation. It is still being built and is not published yet.",
        es: "Un portafolio personal en inglés y español, con sistema de diseño propio y una animación característica. Sigue en construcción y aún no está publicado.",
      },
      problem: {
        en: "Give the portfolio a recognisable identity without giving up accessibility or performance.",
        es: "Dar al portafolio una identidad reconocible sin renunciar a la accesibilidad ni al rendimiento.",
      },
      contribution: {
        en: "Creative direction and product decisions by Santiago, implemented with Claude Code as a development agent.",
        es: "Dirección creativa y decisiones de producto de Santiago, implementadas con Claude Code como agente de desarrollo.",
      },
      scope: [
        { en: "Bilingual content with dark and light themes", es: "Contenido bilingüe con temas oscuro y claro" },
        { en: "Animated glass sculpture that reacts to the pointer", es: "Escultura de cristal animada que reacciona al puntero" },
        { en: "Experience timeline and project case studies", es: "Línea de tiempo de experiencia y casos de estudio" },
      ],
      decisions: [
        {
          en: "A hybrid 2.5D scene in plain WebGL, with 45 fragments drawn in a single call, instead of a 3D library.",
          es: "Escena híbrida 2.5D en WebGL directo, con 45 fragmentos dibujados en una sola llamada, en lugar de una librería 3D.",
        },
        {
          en: "Text is rendered on the server and never waits for the scene.",
          es: "El texto se genera en el servidor y nunca espera a la escena.",
        },
        {
          en: "A still image replaces the animation for reduced motion or without WebGL.",
          es: "Una imagen estática sustituye la animación con movimiento reducido o sin WebGL.",
        },
      ],
      architecture: {
        en: "Next.js App Router with statically rendered pages, content in typed files, client code only where there is interaction, and a lazily loaded scene.",
        es: "Next.js con App Router y páginas estáticas, contenido en archivos tipados, código de cliente solo donde hay interacción y escena cargada en diferido.",
      },
      challenges: [
        {
          en: "Real-time 3D could not reach the look of the glass reference, so the scene moved to a hybrid approach.",
          es: "El 3D en tiempo real no alcanzaba el aspecto de la referencia de cristal, así que la escena pasó a un enfoque híbrido.",
        },
        {
          en: "A browser can accept a backdrop blur and not paint it, so the navbar keeps its contrast through opacity alone.",
          es: "Un navegador puede aceptar el desenfoque de fondo y no pintarlo, así que la barra mantiene su contraste solo con la opacidad.",
        },
      ],
    },
  },
];

export const visibleProjects = allProjects.filter(
  (project) => !project.hidden && (showPlanned || project.status !== "planned"),
);

/**
 * Build-time switch for tests of the preserved modal and case study code: it opens every action,
 * and only where the labs are on (`ENABLE_LAB=1`, or development). A normal production build
 * ignores it, so it can never publish unfinished pages.
 */
const openAll = process.env.LAB_ENABLED === "1" && process.env.ENABLE_ALL_PROJECT_ACTIONS === "1";

export const isPreviewOpen = (project: Project) => openAll || project.availability.preview;
export const isCaseStudyOpen = (project: Project) => openAll || project.availability.caseStudy;

/** The only projects with a public case study page. */
export const caseStudyProjects = visibleProjects.filter(isCaseStudyOpen);

export const findCaseStudy = (slug: string) => caseStudyProjects.find((project) => project.slug === slug);
