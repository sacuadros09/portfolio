import { defaultLocale, localeCookieName, locales } from "./config";

/** Sends `/` to the saved locale, or to the default one. Order matters. */
export function localeRedirects() {
  const saved = locales
    .filter((locale) => locale !== defaultLocale)
    .map((locale) => ({
      source: "/",
      has: [{ type: "cookie" as const, key: localeCookieName, value: locale }],
      destination: `/${locale}`,
      permanent: false,
    }));

  return [
    ...saved,
    { source: "/", destination: `/${defaultLocale}`, permanent: false },
  ];
}
