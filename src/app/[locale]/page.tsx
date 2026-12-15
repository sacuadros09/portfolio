import { notFound } from "next/navigation";
import { AboutSection } from "@/components/sections/AboutSection";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { about } from "@/content/about";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { visibleProjects } from "@/content/projects";
import { stack } from "@/content/stack";
import { isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <Hero locale={locale} t={t.hero} profile={profile} />

      <div className="mx-auto max-w-page px-6">
        <Experience locale={locale} t={t.experience} title={t.nav.experience} entries={experience} />
        <Projects locale={locale} t={t.projects} title={t.nav.projects} projects={visibleProjects} />
        <Stack locale={locale} t={t.stack} title={t.nav.stack} categories={stack} />
        <AboutSection locale={locale} t={t.about} title={t.nav.about} about={about} />
        <Contact locale={locale} t={t.contact} eggs={t.eggs} title={t.nav.contact} profile={profile} />
      </div>
    </main>
  );
}
