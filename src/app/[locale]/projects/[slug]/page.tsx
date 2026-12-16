import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectArt } from "@/components/sections/ProjectArt";
import { ProjectLinks, ProjectStatusBadge, Technologies } from "@/components/sections/ProjectDetails";
import { Shards } from "@/components/ui/Shards";
import { caseStudyProjects, findCaseStudy } from "@/content/projects";
import { isLocale, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  // Only the case studies the owner has opened; any other address answers 404.
  return caseStudyProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = findCaseStudy(slug);
  if (!isLocale(locale) || !project) notFound();
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: `${project.title[locale]} — Santiago Cuadros`,
    description: project.summary[locale],
  });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="reveal grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="max-w-2xl leading-relaxed text-pretty">{children}</div>
    </section>
  );
}

function List({ items, locale }: { items: readonly Record<Locale, string>[]; locale: Locale }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item.en}>{item[locale]}</li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  const project = findCaseStudy(slug);
  if (!isLocale(locale) || !project) notFound();

  const t = dictionaries[locale].projects;
  const study = project.caseStudy;
  const planned = project.status === "planned";
  const next = caseStudyProjects[(caseStudyProjects.indexOf(project) + 1) % caseStudyProjects.length]!;
  // Say what is still missing instead of leaving silent gaps or filling them.
  const missing = [
    !study.problem && t.sections.problem,
    !study.contribution && t.sections.contribution,
    !study.decisions && t.sections.decisions,
    !study.architecture && t.sections.architecture,
    !study.challenges && t.sections.challenges,
    !study.results && t.sections.results,
  ].filter((name) => !!name);

  return (
    <main id="content" tabIndex={-1} className="mx-auto max-w-page px-6 pt-28 pb-section outline-none">
      <p>
        <a href={`/${locale}#projects`} className="inline-flex min-h-11 items-center gap-2 text-sm text-accent">
          <span aria-hidden="true" className="nudge-left">←</span>
          {t.back}
        </a>
      </p>

      <header className="relative mt-6 flex flex-col items-start gap-5">
        <Shards className="top-0 right-0" />
        <ProjectStatusBadge status={project.status} label={t.status[project.status]} />
        <h1 className="text-display font-bold text-balance">{project.title[locale]}</h1>
        <p className="max-w-2xl text-lg text-pretty text-muted">{project.summary[locale]}</p>
        {planned && <p className="max-w-2xl border-l-2 border-accent pl-4">{t.plannedNote}</p>}
        <ProjectLinks project={project} t={t} />
      </header>

      <ProjectArt
        project={project}
        locale={locale}
        caption={project.image ? t.sculpture : t.conceptual}
        className="mt-10 aspect-[4/3] rounded-card border border-line sm:aspect-[21/9]"
      />

      <div className="mt-12">
        <Block title={t.sections.overview}>
          <p>{study.overview[locale]}</p>
        </Block>
        {study.problem && (
          <Block title={t.sections.problem}>
            <p>{study.problem[locale]}</p>
          </Block>
        )}
        {study.contribution && (
          <Block title={t.sections.contribution}>
            <p>{study.contribution[locale]}</p>
          </Block>
        )}
        <Block title={planned ? t.sections.plannedScope : t.sections.scope}>
          <List items={study.scope} locale={locale} />
        </Block>
        <Block title={t.sections.stack}>
          <Technologies project={project} t={t} />
        </Block>
        {study.decisions && (
          <Block title={t.sections.decisions}>
            <List items={study.decisions} locale={locale} />
          </Block>
        )}
        {study.architecture && (
          <Block title={t.sections.architecture}>
            <p>{study.architecture[locale]}</p>
          </Block>
        )}
        {study.challenges && (
          <Block title={t.sections.challenges}>
            <List items={study.challenges} locale={locale} />
          </Block>
        )}
        {study.results && (
          <Block title={t.sections.results}>
            <List items={study.results} locale={locale} />
          </Block>
        )}
        {missing.length > 0 && (
          <Block title={t.sections.pending}>
            <p className="text-muted">{planned ? t.pendingPlanned : t.pendingBuilding}</p>
            <p className="mt-2 text-muted">{missing.join(" · ")}</p>
          </Block>
        )}
      </div>

      {next !== project && (
        <nav aria-label={t.next} className="border-t border-line pt-8">
          <a href={`/${locale}/projects/${next.slug}`} className="group inline-flex min-h-11 flex-col gap-1">
            <span className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{t.next}</span>
            <span className="font-heading text-2xl font-bold group-hover:text-accent">{next.title[locale]} <span aria-hidden="true" className="nudge-right">→</span>
            </span>
          </a>
        </nav>
      )}
    </main>
  );
}
