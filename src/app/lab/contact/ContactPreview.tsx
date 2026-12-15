import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import type { Profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import "../../closing.css";

/** Stand-ins that only go back to the top: they show the layout, not real destinations. */
const demo: Profile = {
  links: { github: "#content", linkedin: "#content", email: "demo@example.com" },
  cv: { en: "#content", es: "#content" },
};

export default function ContactPreview({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <main id="content" lang={locale} className="mx-auto max-w-page px-6">
        <h1 className="pt-8 text-center font-mono text-xs font-normal text-muted">
          Demostración: el correo, GitHub, LinkedIn y el CV son ficticios.
        </h1>
        <Contact locale={locale} t={t.contact} eggs={t.eggs} title={t.nav.contact} profile={demo} />
      </main>
      <Footer t={t.footer} labels={t.contact} profile={demo} />
    </>
  );
}
