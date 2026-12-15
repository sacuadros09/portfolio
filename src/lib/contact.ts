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
