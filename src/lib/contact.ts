import type { Profile } from "@/content/profile";

export type ContactLink = { key: "email" | "github" | "linkedin"; href: string; external: boolean };

/** Only what the owner has approved; anything still `null` is left out. */
export function contactLinks({ email, github, linkedin }: Profile["links"]): ContactLink[] {
  const links = [
    email && { key: "email", href: `mailto:${email}`, external: false },
    github && { key: "github", href: github, external: true },
    linkedin && { key: "linkedin", href: linkedin, external: true },
  ];
  return links.filter((link): link is ContactLink => !!link);
}

/** The four ways to reach the owner. */
export type ContactKey = "cv" | "github" | "linkedin" | "email";

/**
 * Where each one goes, in reading order. The Hero and the footer deliberately have none:
 * "View Projects" is the Hero's only action and the footer is minimal. Nothing is shown for a destination that is not approved.
 */
export const contactPlacement = {
  contact: ["email", "github", "linkedin", "cv"],
} as const satisfies Record<string, readonly ContactKey[]>;

export type ContactSurface = keyof typeof contactPlacement;

/** The approved destinations for one place on the page, in that place's order. */
export function linksFor(surface: ContactSurface, destinations: Record<ContactKey, string | null>) {
  return contactPlacement[surface].flatMap((key) => {
    const value = destinations[key];
    return value ? [{ key, value }] : [];
  });
}
