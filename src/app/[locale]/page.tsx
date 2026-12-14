import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isLocale } from "@/i18n/config";
import { dictionaries, sectionIds } from "@/i18n/dictionaries";

// Shell only: every section is a landing spot for the navigation until its phase.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const [home, ...rest] = sectionIds;

  return (
    <main id="content" tabIndex={-1} className="mx-auto max-w-page px-6 outline-none">
      <section id={home} tabIndex={-1} aria-labelledby="home-title" className="flex min-h-svh flex-col justify-center gap-4 pt-24">
        <h1 id="home-title" className="text-display font-bold">
          Santiago Cuadros
        </h1>
        <p className="text-lg text-muted">{t.shell.status}</p>
      </section>

      {rest.map((id) => (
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
    </main>
  );
}
