"use client";

import { languageAttribute } from "@/lib/language";
import { localeCookie, localizedPath, locales, type Locale } from "@/i18n/config";

const names: Record<Locale, string> = { en: "English", es: "Español" };

/**
 * Plain links on purpose: a full load sets `lang` and re-applies the saved theme.
 * The cookie makes `/` remember the choice. An inline script (`languageScript`) does the
 * cookie and the section before React is active; the handler below covers pages React
 * renders in the browser, such as the 404.
 */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-full border border-line">
      {locales.map((option) => (
        <a
          key={option}
          href={`/${option}`}
          hrefLang={option}
          {...{ [languageAttribute]: option }}
          aria-current={option === locale ? "true" : undefined}
          onClick={(event) => {
            document.cookie = localeCookie(option);
            const { pathname, hash } = window.location;
            event.currentTarget.href = localizedPath(pathname, option) + hash;
          }}
          className="grid min-h-11 min-w-11 place-items-center rounded-full font-mono text-xs text-muted uppercase transition-colors hover:text-ink aria-[current]:bg-accent aria-[current]:text-on-accent"
        >
          {option}
          <span className="sr-only" lang={option}>
            {" "}
            {names[option]}
          </span>
        </a>
      ))}
    </div>
  );
}
