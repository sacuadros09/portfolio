import { Logo } from "@/components/brand/Logo";
import { TextLink } from "@/components/ui/TextLink";
import type { Profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { contactLinks } from "@/lib/contact";

type Props = { t: Dictionary["footer"]; labels: Dictionary["contact"]; profile: Profile };

/** Shared by the home page and the case studies. */
export function Footer({ t, labels, profile }: Props) {
  const links = contactLinks(profile.links);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-6 py-10 text-sm md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-3">
          <Logo width={28} height={28} className="shrink-0" />
          <span>
            <span className="block font-heading font-bold">Santiago Cuadros Mateus</span>
            <span className="text-muted">{t.role}</span>
          </span>
        </p>

        {links.length > 0 && (
          <ul aria-label={labels.links} className="flex flex-wrap gap-x-6">
            {links.map((link) => (
              <li key={link.key} className="flex min-h-11 items-center">
                <TextLink href={link.href} externalLabel={link.external ? labels.newTab : undefined}>
                  {labels[link.key]}
                </TextLink>
              </li>
            ))}
          </ul>
        )}

        <p className="flex flex-wrap items-center gap-x-6 text-muted">
          <span>© {new Date().getFullYear()}</span>
          <a href="#content" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink">
            {t.top}
            <span aria-hidden="true" className="nudge-up">↑</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
