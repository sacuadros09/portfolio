import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;

export type About = {
  /** Two short paragraphs: the professional background, then the direction. The first is set larger. */
  story: readonly [Text, Text];
  education: { degree: Text; school: string; period: string };
  now: { title: Text; place: string; detail: Text };
  languages: readonly { name: Text; level: Text }[];
  base: Text;
  /** A real photograph under public/, only once the owner approves one. */
  photo: { src: string; alt: Text } | null;
};

// Facts from the CVs and the master plan; the wording awaits the owner's review.
export const about: About = {
  story: [
    {
      en: "I am a software developer with frontend and backend experience, building web applications, integrating databases and developing automated solutions.",
      es: "Soy desarrollador de software con experiencia en frontend y backend, construyendo aplicaciones web, integrando bases de datos y desarrollando soluciones automatizadas.",
    },
    {
      en: "I am currently specializing in Artificial Intelligence and Machine Learning at Anyone AI. My goal is to combine software engineering with artificial intelligence to build applications that solve real problems. My training in Interactive Media Design complements my profile with knowledge of usability and accessibility.",
      es: "Actualmente me especializo en Inteligencia Artificial y Machine Learning en Anyone AI. Mi objetivo es combinar la ingeniería de software con la inteligencia artificial para construir aplicaciones que resuelvan problemas reales. Mi formación en Diseño de Medios Interactivos complementa mi perfil con conocimientos de usabilidad y accesibilidad.",
    },
  ],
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
  languages: [
    { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" } },
    { name: { en: "English", es: "Inglés" }, level: { en: "B2", es: "B2" } },
  ],
  base: { en: "Cali, Colombia", es: "Cali, Colombia" },
  photo: null,
};
