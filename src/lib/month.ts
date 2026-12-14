import type { Locale } from "@/i18n/config";

/** "2026-11" as a short month and year. UTC keeps the month from slipping. */
export function formatMonth(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${value}-01T00:00:00Z`),
  );
}
