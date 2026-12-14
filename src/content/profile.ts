import type { Locale } from "@/i18n/config";

export type Profile = {
  links: { github: string | null; linkedin: string | null; email: string | null };
  /** Paths under public/, one approved PDF per language. */
  cv: Record<Locale, string | null>;
};

/**
 * Public destinations. `null` means "not approved yet" and the site shows
 * nothing for it: never fill one in without the owner's confirmation.
 */
export const profile: Profile = {
  links: { github: null, linkedin: null, email: null },
  cv: { en: null, es: null },
};
