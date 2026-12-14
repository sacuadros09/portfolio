import { notFound } from "next/navigation";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { visibleProjects } from "@/content/projects";
import { isLocale } from "@/i18n/config";
import { dictionaries, sectionIds } from "@/i18n/dictionaries";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const pending = sectionIds.filter((id) => !["home", "experience", "projects"].includes(id));

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <Hero locale={locale} t={t.hero} profile={profile} />

      {/* Landing spots for the navigation until each section's phase. */}
      <div className="mx-auto max-w-page px-6">
        <Experience locale={locale} t={t.experience} title={t.nav.experience} entries={experience} />
        <Projects locale={locale} t={t.projects} title={t.nav.projects} projects={visibleProjects} />

        {pending.map((id) => (
          <section
            key={id}
            id={id}
            tabIndex={-1}
            aria-labelledby={`${id}-title`}
            className="min-h-[70svh] border-t border-line py-section last:min-h-svh"
          >
            <SectionHeading id={`${id}-title`} title={t.nav[id]} description={t.shell.pending} />
          </section>
        ))}
      </div>
    </main>
  );
}
