import { Magnetic } from "@/components/ui/Magnetic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Shards } from "@/components/ui/Shards";
import { isCaseStudyOpen, isPreviewOpen, type Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { bentoSpans } from "@/lib/bento";
import { ProjectArt } from "./ProjectArt";
import { ProjectLinks, ProjectStatusBadge, Technologies } from "./ProjectDetails";
import { ProjectPreview } from "./ProjectPreview";

type Labels = Dictionary["projects"];

const wide = { 12: "lg:col-span-12 md:col-span-2", 7: "lg:col-span-7", 5: "lg:col-span-5" } as const;

/** An action the owner has not opened yet: present, quiet and not operable. */
function ClosedAction({ label, title, reason }: { label: string; title: string; reason: string }) {
  return (
    <button
      type="button"
      disabled
      title={reason}
      className="inline-flex min-h-11 cursor-not-allowed items-center rounded-full border border-line px-5 text-sm font-medium text-muted opacity-60"
    >
      {label}
      <span className="sr-only">
        : {title} — {reason}
      </span>
    </button>
  );
}

type CardProps = { project: Project; locale: Locale; t: Labels; className: string };

function Card({ project, locale, t, className }: CardProps) {
  const href = `/${locale}/projects/${project.slug}`;
  const id = `project-${project.slug}`;
  const featured = project.featured;

  return (
    <li className={`reveal ${className}`}>
      <article
        aria-labelledby={id}
        data-light
        className={`project-card glass flex h-full flex-col overflow-hidden rounded-card ${featured ? "lg:grid lg:grid-cols-[7fr_5fr]" : ""}`}
      >
        <ProjectArt
          project={project}
          locale={locale}
          caption={project.image ? t.sculpture : t.conceptual}
          className={featured ? "aspect-[4/3] lg:aspect-auto lg:min-h-[30rem]" : "aspect-[16/10] lg:aspect-auto lg:h-64"}
        />
        <div className={`flex flex-1 flex-col items-start gap-4 p-5 sm:p-7 ${featured ? "lg:justify-center lg:p-10" : ""}`}>
          <div className="flex flex-wrap items-center gap-3">
            <ProjectStatusBadge status={project.status} label={t.status[project.status]} />
            {featured && <span className="font-mono text-xs tracking-[0.18em] text-accent uppercase">{t.featured}</span>}
          </div>
          <h3 id={id} className={`font-bold tracking-tight text-balance ${featured ? "text-title" : "text-2xl"}`}>
            {project.title[locale]}
          </h3>
          <p className="text-pretty text-muted">{project.summary[locale]}</p>
          <Technologies project={project} t={t} />
          <ProjectLinks project={project} t={t} />
          <div className={`flex flex-wrap items-center gap-3 pt-2 ${featured ? "" : "mt-auto"}`}>
            {isCaseStudyOpen(project) ? (
              <Magnetic>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-on-accent transition-shadow hover:shadow-[0_10px_30px_-12px_var(--accent)]"
                >
                  {t.caseStudy}
                  <span className="sr-only">: {project.title[locale]}</span>
                  <span aria-hidden="true" className="nudge-right">→</span>
                </a>
              </Magnetic>
            ) : (
              <ClosedAction label={t.caseStudy} title={project.title[locale]} reason={t.unavailable} />
            )}
            {isPreviewOpen(project) ? (
              <ProjectPreview title={project.title[locale]} labels={{ open: t.preview, close: t.close }}>
                <div className="flex flex-col items-start gap-4">
                  <ProjectStatusBadge status={project.status} label={t.status[project.status]} />
                  <p className="text-pretty">{project.caseStudy.overview[locale]}</p>
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-muted marker:text-accent">
                    {project.caseStudy.scope.map((item) => (
                      <li key={item.en}>{item[locale]}</li>
                    ))}
                  </ul>
                  <Technologies project={project} t={t} />
                  {isCaseStudyOpen(project) && (
                    <a href={href} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                      {t.caseStudy}
                    </a>
                  )}
                </div>
              </ProjectPreview>
            ) : (
              <ClosedAction label={t.preview} title={project.title[locale]} reason={t.unavailable} />
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

type Props = { locale: Locale; t: Labels; title: string; projects: readonly Project[] };

/** One featured project across the page, then an uneven grid for the rest. */
export function Projects({ locale, t, title, projects }: Props) {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);
  const spans = bentoSpans(others.length);

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="relative scroll-mt-4! py-section outline-none">
      <Shards className="top-24 right-0" />
      <SectionHeading id="projects-title" title={title} description={t.intro} />
      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {featured.map((project) => (
          <Card key={project.slug} project={project} locale={locale} t={t} className={wide[12]} />
        ))}
        {others.map((project, index) => (
          <Card key={project.slug} project={project} locale={locale} t={t} className={wide[spans[index]!]} />
        ))}
      </ul>
    </section>
  );
}
