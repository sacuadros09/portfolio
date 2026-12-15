import type { Locale } from "@/i18n/config";
import type { TechIconName } from "./tech-icons";

/**
 * Where a skill comes from: a role in the experience timeline, the skills list of
 * the CV, or a personal project that is being built.
 */
export type Evidence = "experience" | "cv" | "project";

export type Skill = {
  /** A string, or one per language for ideas that are translated. */
  name: string | Record<Locale, string>;
  evidence: Evidence;
  /** The CV says these are being deepened now, in the fellowship. */
  learning?: boolean;
  icon?: TechIconName;
  /** Two letters for tools without an available logo. */
  monogram?: string;
};

export type CategoryId = "frontend" | "ai" | "backend" | "agents" | "design" | "testing";

export type Category = {
  id: CategoryId;
  /** Software development and AI get large tiles; the rest, compact chips. */
  prominent?: boolean;
  skills: readonly Skill[];
};

// In reading order, which is also the order of the grid.
export const stack: readonly Category[] = [
  {
    id: "frontend",
    prominent: true,
    skills: [
      { name: "React", evidence: "experience", icon: "react" },
      { name: "TypeScript", evidence: "experience", icon: "typescript" },
      { name: "JavaScript", evidence: "experience", icon: "javascript" },
      { name: "Tailwind CSS", evidence: "experience", icon: "tailwindcss" },
      { name: "Vite", evidence: "experience", icon: "vite" },
      { name: "HTML", evidence: "cv", icon: "html5" },
      { name: "CSS", evidence: "cv", icon: "css" },
      { name: "Zustand", evidence: "project", monogram: "Zu" },
    ],
  },
  {
    id: "ai",
    prominent: true,
    skills: [
      { name: "PyTorch", evidence: "experience", icon: "pytorch" },
      { name: "Scikit-learn", evidence: "experience", icon: "scikitlearn" },
      { name: "Hugging Face", evidence: "experience", icon: "huggingface" },
      { name: "Pandas", evidence: "cv", icon: "pandas" },
      { name: "NumPy", evidence: "cv", icon: "numpy" },
      { name: "Machine Learning", evidence: "cv", learning: true },
      { name: "Deep Learning", evidence: "cv", learning: true },
      { name: "NLP", evidence: "cv", learning: true },
      { name: { en: "LLM evaluation", es: "Evaluación de LLMs" }, evidence: "cv", learning: true },
    ],
  },
  {
    id: "backend",
    prominent: true,
    skills: [
      { name: "Python", evidence: "experience", icon: "python" },
      { name: "Django", evidence: "cv", icon: "django" },
      { name: "PostgreSQL", evidence: "cv", icon: "postgresql" },
      { name: "Supabase", evidence: "experience", icon: "supabase" },
      { name: "SQL", evidence: "cv", monogram: "SQL" },
    ],
  },
  {
    id: "agents",
    skills: [
      { name: "Claude Code", evidence: "experience", icon: "claude" },
      { name: "Context Engineering", evidence: "cv" },
      { name: { en: "Custom rules and skills", es: "Reglas y skills propias" }, evidence: "cv" },
      { name: "Agent Engineering", evidence: "cv", learning: true },
    ],
  },
  {
    id: "design",
    skills: [
      { name: "Figma", evidence: "experience", icon: "figma" },
      { name: "Illustrator", evidence: "experience", monogram: "Il" },
      { name: "Adobe Premiere Pro", evidence: "experience", monogram: "Pr" },
      { name: "After Effects", evidence: "experience", monogram: "Ae" },
      { name: "Blender", evidence: "cv", icon: "blender" },
      { name: "Canva", evidence: "cv", monogram: "Ca" },
      { name: "Flow", evidence: "experience", monogram: "Fl" },
      { name: "ElevenLabs", evidence: "experience", icon: "elevenlabs" },
    ],
  },
  {
    id: "testing",
    skills: [
      { name: "Git", evidence: "experience", icon: "git" },
      { name: "Pytest", evidence: "experience", icon: "pytest" },
      { name: "Vitest", evidence: "project", icon: "vitest" },
      { name: "Notion", evidence: "cv", icon: "notion" },
    ],
  },
];
