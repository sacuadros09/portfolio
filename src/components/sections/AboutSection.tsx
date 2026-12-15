import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Shards } from "@/components/ui/Shards";
import type { About } from "@/content/about";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { locale: Locale; t: Dictionary["about"]; title: string; about: About };

function Tile({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return (
    <GlassCard className={`reveal flex flex-col gap-3 ${className}`}>
      <h3 className="font-mono text-xs font-normal tracking-[0.18em] text-accent uppercase">{label}</h3>
      {children}
    </GlassCard>
  );
}

/** The story as open editorial text, and the facts around it as a small bento. */
export function AboutSection({ locale, t, title, about }: Props) {
  const [opening, ...chapters] = about.story;

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="relative scroll-mt-4! py-section outline-none">
      <Shards className="top-20 right-8" />
      <SectionHeading id="about-title" title={title} description={t.intro} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="reveal flex flex-col gap-6 self-start">
          <p className="font-heading text-2xl leading-snug font-medium text-pretty sm:text-3xl">{opening![locale]}</p>
          {chapters.map((chapter) => (
            <p key={chapter.en} className="max-w-xl text-lg leading-relaxed text-pretty text-muted">
              {chapter[locale]}
            </p>
          ))}
          <p className="mt-2 border-l-2 border-accent pl-5 font-heading text-xl font-medium text-accent">{about.motto[locale]}</p>
        </div>

        {about.photo && (
          // eslint-disable-next-line @next/next/no-img-element -- prepared by hand before approval
          <img src={about.photo.src} alt={about.photo.alt[locale]} loading="lazy" className="rounded-card" />
        )}

        <div className="grid content-start gap-4 sm:grid-cols-2">
          <Tile label={t.education} className="sm:col-span-2">
            <p className="text-lg font-medium">{about.education.degree[locale]}</p>
            <p className="text-muted">
              {about.education.school} · {about.education.period}
            </p>
          </Tile>
          <Tile label={t.now} className="sm:col-span-2">
            <p className="text-lg font-medium">
              {about.now.title[locale]} · {about.now.place}
            </p>
            <p className="text-muted">{about.now.detail[locale]}</p>
          </Tile>
          <Tile label={t.edge} className="sm:col-span-2">
            <p>{about.edge[locale]}</p>
          </Tile>
          <Tile label={t.offScreen} className="">
            <p>{about.offScreen[locale]}</p>
          </Tile>
          <Tile label={t.languages} className="">
            <ul className="flex flex-col gap-1">
              {about.languages.map((language) => (
                <li key={language.name.en}>
                  {language.name[locale]} <span className="text-muted">· {language.level[locale]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-2 text-sm text-muted">{about.base[locale]}</p>
          </Tile>
        </div>
      </div>
    </section>
  );
}
