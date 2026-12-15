import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;

export type About = {
  /** The story, one paragraph per chapter. The first one is set larger. */
  story: readonly Text[];
  motto: Text;
  education: { degree: Text; school: string; period: string };
  now: { title: Text; place: string; detail: Text };
  edge: Text;
  offScreen: Text;
  languages: readonly { name: Text; level: Text }[];
  base: Text;
  /** A real photograph under public/, only once the owner approves one. */
  photo: { src: string; alt: Text } | null;
};

// Facts from the CVs and the master plan; the wording awaits the owner's review.
export const about: About = {
  story: [
    {
      en: "I came to software through design. Studying Interactive Media Design gave me an eye for usability, accessibility and how a digital product comes together.",
      es: "Llegué al software por el diseño. Estudiar Diseño de Medios Interactivos me dio ojo para la usabilidad, la accesibilidad y la forma en que se construye un producto digital.",
    },
    {
      en: "From there I moved into building what sits behind the screen too: interfaces, data and authentication, mostly with React, TypeScript, JavaScript and Python.",
      es: "De ahí pasé a construir también lo que hay detrás de la pantalla: interfaces, datos y autenticación, sobre todo con React, TypeScript, JavaScript y Python.",
    },
    {
      en: "Today I am taking that into artificial intelligence, learning how models are built, evaluated and put to work inside real applications.",
      es: "Hoy llevo ese camino hacia la inteligencia artificial: aprendo cómo se construyen, se evalúan y se ponen a trabajar los modelos dentro de aplicaciones reales.",
    },
  ],
  motto: {
    en: "Well engineered on the inside, clear to the person using it.",
    es: "Bien construido por dentro y claro para quien lo usa.",
  },
  education: {
    degree: { en: "Bachelor's Degree in Interactive Media Design", es: "Profesional en Diseño de Medios Interactivos" },
    school: "Universidad Icesi",
    period: "2021 – 2026",
  },
  now: {
    title: { en: "AI & Machine Learning Fellow", es: "AI & Machine Learning Fellow" },
    place: "Anyone AI",
    detail: {
      en: "Deepening Machine Learning, Deep Learning, NLP, LLM evaluation and Agent Engineering.",
      es: "Profundizando en Machine Learning, Deep Learning, NLP, evaluación de LLMs y Agent Engineering.",
    },
  },
  edge: {
    en: "I can discuss a layout and a database in the same conversation, and design the interface before I build it.",
    es: "Puedo hablar de una composición y de una base de datos en la misma conversación, y diseñar la interfaz antes de construirla.",
  },
  offScreen: {
    en: "Football and games. Both found their way into Batalla Naval Futbolera.",
    es: "El fútbol y los juegos. Los dos terminaron en Batalla Naval Futbolera.",
  },
  languages: [
    { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" } },
    { name: { en: "English", es: "Inglés" }, level: { en: "B2", es: "B2" } },
  ],
  base: { en: "Cali, Colombia", es: "Cali, Colombia" },
  photo: null,
};
