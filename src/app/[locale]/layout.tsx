import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "@/app/fonts";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { ConsoleNote } from "@/components/layout/ConsoleNote";
import { Footer } from "@/components/layout/Footer";
import { GlassLight } from "@/components/layout/GlassLight";
import { Navbar } from "@/components/layout/Navbar";
import { isLocale, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { defaultTheme } from "@/lib/theme";
import "../globals.css";
import "../hero.css";
import "../experience.css";
import "../projects.css";
import "../closing.css";
import "../motion.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { title, description } = dictionaries[locale].meta;
  return pageMetadata({ locale, title, description });
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return (
    // The inline script may change data-theme before React hydrates.
    <html
      lang={locale}
      className={fontVariables}
      data-theme={defaultTheme}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <a
          href="#content"
          className="sr-only z-50 rounded-full bg-accent px-5 py-3 text-sm font-medium text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.skipToContent}
        </a>
        <MotionProvider>
          <Navbar locale={locale} nav={t.nav} />
          {children}
          <Footer t={t.footer} />
        </MotionProvider>
        <GlassLight />
        <ConsoleNote message={t.eggs.console} />
      </body>
    </html>
  );
}
