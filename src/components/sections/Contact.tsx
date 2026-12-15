import { FragmentAssembly } from "@/components/brand/FragmentAssembly";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import type { Profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { contactLinks } from "@/lib/contact";

type Props = { locale: Locale; t: Dictionary["contact"]; eggs: Dictionary["eggs"]; title: string; profile: Profile };

/** The closing page: one large invitation, whatever channels are approved, and the mark. */
export function Contact({ locale, t, eggs, title, profile }: Props) {
  const links = contactLinks(profile.links);
  const cv = profile.cv[locale];

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="contact-light flex min-h-[85svh] scroll-mt-4! flex-col items-center justify-center gap-8 border-t border-line py-section text-center outline-none"
    >
      <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">{title}</p>
      <h2 id="contact-title" className="reveal max-w-4xl text-display font-bold text-balance">
        {t.headline}
      </h2>
      <p className="max-w-xl text-lg text-pretty text-muted">{t.text}</p>

      {links.length > 0 || cv ? (
        <ul aria-label={t.links} className="flex flex-wrap justify-center gap-3">
          {links.map((link, index) => (
            <li key={link.key}>
              <Magnetic>
                <Button
                  href={link.href}
                  variant={index ? "secondary" : "primary"}
                  {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {t[link.key]}
                  {link.external && <span className="sr-only"> ({t.newTab})</span>}
                </Button>
              </Magnetic>
            </li>
          ))}
          {cv && (
            <li>
              <Magnetic>
                <Button href={cv} download variant="secondary">
                  {t.cv}
                </Button>
              </Magnetic>
            </li>
          )}
        </ul>
      ) : (
        <p className="rounded-full border border-dashed border-line-strong px-5 py-3 text-sm text-muted">{t.pending}</p>
      )}

      <FragmentAssembly className="size-36 sm:size-44" replayLabel={eggs.reassemble} message={eggs.converged} />
    </section>
  );
}
