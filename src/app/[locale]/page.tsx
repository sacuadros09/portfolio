import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";
import { isLocale } from "@/i18n/config";
import { dictionaries, sectionIds } from "@/i18n/dictionaries";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const [, ...rest] = sectionIds;

  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <Hero locale={locale} t={t.hero} profile={profile} />

      {/* Landing spots for the navigation until each section's phase. */}
      <div className="mx-auto max-w-page px-6">
        {rest.map((id) => (
          <section
            key={id}
            id={id}
            tabIndex={-1}
            aria-labelledby={`${id}-title`}
            className="min-h-[70svh] border-t border-line py-section first:border-t-0 last:min-h-svh"
          >
            <SectionHeading id={`${id}-title`} title={t.nav[id]} description={t.shell.pending} />
          </section>
        ))}
      </div>
    </main>
  );
}
