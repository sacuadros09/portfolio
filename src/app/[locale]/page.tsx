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
import { localePath } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const base = siteUrl();
  // Only facts already public on the page; the e-mail and the city are left out on purpose.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Santiago Cuadros Mateus",
    jobTitle: t.meta.jobTitle,
    description: t.meta.description,
    ...(base && { url: new URL(localePath(locale, ""), base).toString() }),
    sameAs: [profile.links.github, profile.links.linkedin].filter((link) => !!link),
  };

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero t={t.hero} />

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
