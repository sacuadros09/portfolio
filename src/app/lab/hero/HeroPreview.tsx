import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default function HeroPreview({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <MotionProvider>
      <Navbar locale={locale} nav={t.nav} />
      <main lang={locale}>
        <Hero t={t.hero} />
        <p className="px-6 py-16 text-center font-mono text-xs text-muted">
          Demostración: el CV, GitHub, LinkedIn y el correo son ficticios. El sitio real no los muestra hasta que
          se aprueben.
        </p>
      </main>
    </MotionProvider>
  );
}
