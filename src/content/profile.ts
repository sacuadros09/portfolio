import type { Locale } from "@/i18n/config";

export type Profile = {
  links: { github: string | null; linkedin: string | null; email: string | null };
  /** Paths under public/, one approved PDF per language. */
  cv: Record<Locale, string | null>;
};

/**
 * The only place with public contact details (approved by the owner). `null` means
 * "not approved" and the site shows nothing for it. The CVs are the public versions
 * (no phone number, no metadata, no tracking parameters); the originals stay in private/.
 */
export const profile: Profile = {
  links: {
    github: "https://github.com/sacuadros09",
    linkedin: "https://www.linkedin.com/in/santiago-cuadros-aiengineer/",
    email: "sacuma09@gmail.com",
  },
  cv: { en: "/cv/santiago-cuadros-cv-en.pdf", es: "/cv/santiago-cuadros-cv-es.pdf" },
};
