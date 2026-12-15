import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import type { Experience as Entry } from "@/content/experience";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatMonth } from "@/lib/month";
import { techIconPath } from "@/lib/tech-icon";

type Props = { locale: Locale; t: Dictionary["experience"]; title: string; entries: readonly Entry[] };

function Period({ entry, locale, present }: { entry: Entry; locale: Locale; present: string }) {
  return (
    <p className="font-mono text-sm text-muted">
      <time dateTime={entry.start}>{formatMonth(entry.start, locale)}</time>
      {" — "}
      {entry.end ? (
        <time dateTime={entry.end}>{formatMonth(entry.end, locale)}</time>
      ) : (
        <span className="text-accent">{present}</span>
      )}
    </p>
  );
}

function Body({ entry, locale, t }: { entry: Entry; locale: Locale; t: Dictionary["experience"] }) {
  const headingId = `experience-${entry.id}`;
  return (
    <>
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">{t.kinds[entry.kind]}</p>
      <h3 id={headingId} className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
        {entry.organization}
        {entry.project && <span className="font-medium text-muted"> · {entry.project}</span>}
      </h3>
      <p className="mt-1 font-heading text-base font-medium sm:text-lg">
        {entry.role[locale]}
        <span className="text-muted"> — {entry.location[locale]}</span>
      </p>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">{entry.summary[locale]}</p>
      <ul className="mt-4 flex max-w-2xl flex-col gap-2.5 text-muted">
        {entry.contributions.map((item) => (
          <li key={item.en} className="relative pl-6 leading-relaxed text-pretty">
            <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-1.5 w-3 bg-accent/70 [clip-path:polygon(0_100%,100%_0,70%_100%)]" />
            {item[locale]}
          </li>
        ))}
      </ul>

      <ul aria-label={t.technologies} className="mt-6 flex max-w-2xl flex-wrap gap-2">
        {entry.technologies.map((name) => (
          <li key={name}>
            <TechBadge icon={techIconPath(name)}>{name}</TechBadge>
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * An editorial timeline: dates in the margin, a lit rail, and open text. Only the
 * ongoing role sits on glass, so the page does not become a stack of equal cards.
 * Server rendered; its motion is CSS only.
 */
export function Experience({ locale, t, title, entries }: Props) {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className="scroll-mt-4! py-section outline-none">
      <SectionHeading id="experience-title" title={title} />

      <ol className="timeline relative mt-14 flex flex-col gap-[3.4rem] sm:gap-[5.1rem]">
        {entries.map((entry) => (
          <li key={entry.id} className="timeline-entry relative pl-9 lg:grid lg:grid-cols-[11rem_1fr] lg:gap-20 lg:pl-0">
            <span aria-hidden="true" className={`timeline-node ${entry.end ? "" : "timeline-node-current"}`} />
            <div className="mb-3 lg:mb-0 lg:pt-1 lg:text-right">
              <Period entry={entry} locale={locale} present={t.present} />
            </div>
            <article aria-labelledby={`experience-${entry.id}`} className="timeline-body">
              {entry.end ? (
                <Body entry={entry} locale={locale} t={t} />
              ) : (
                <GlassCard className="-ml-3 p-5! sm:ml-0 sm:p-8!">
                  <Body entry={entry} locale={locale} t={t} />
                </GlassCard>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
