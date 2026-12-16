import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { siteUrl } from "./site";

const openGraphLocale: Record<Locale, string> = { en: "en_US", es: "es_CO" };

/** `/en/projects/x` for locale `en` and path `/projects/x`; the home page has an empty path. */
export const localePath = (locale: Locale, path: string) => `/${locale}${path}`;

/**
 * Title, description, Open Graph and Twitter for one page. When `SITE_URL` is set it also
 * adds the base URL, the canonical address and the `hreflang` alternates (with `x-default`
 * pointing at the default language); without it those are omitted rather than guessed.
 */
export function pageMetadata({ locale, path = "", title, description }: { locale: Locale; path?: string; title: string; description: string }): Metadata {
  const base = siteUrl();
  return {
    title,
    description,
    ...(base && {
      metadataBase: base,
      alternates: {
        canonical: localePath(locale, path),
        languages: {
          ...Object.fromEntries(locales.map((option) => [option, localePath(option, path)])),
          "x-default": localePath("en", path),
        },
      },
    }),
    openGraph: {
      type: "website",
      siteName: "Santiago Cuadros Mateus",
      title,
      description,
      locale: openGraphLocale[locale],
      alternateLocale: locales.filter((option) => option !== locale).map((option) => openGraphLocale[option]),
      ...(base && { url: localePath(locale, path) }),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
