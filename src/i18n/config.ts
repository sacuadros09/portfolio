export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookieName = "NEXT_LOCALE";

/** One year, so the choice is remembered by the redirect from `/`. */
export function localeCookie(locale: Locale) {
  return `${localeCookieName}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

/** The same page in another language. */
export function localizedPath(pathname: string, locale: Locale) {
  const rest = pathname.replace(/^\/(en|es)(?=\/|$)/, "");
  return `/${locale}${rest === "/" ? "" : rest}`;
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
