import { Logo } from "@/components/brand/Logo";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { t: Dictionary["footer"] };

/** Shared by the home page and the case studies. Minimal on purpose: every way to reach the owner lives in Contact. */
export function Footer({ t }: Props) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-6 py-10 text-sm md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-3">
          <Logo height={48} className="shrink-0" />
          <span>
            <span className="block font-heading font-bold">Santiago Cuadros Mateus</span>
            <span className="text-muted">{t.role}</span>
          </span>
        </p>

        <p className="flex flex-wrap items-center gap-x-6 text-muted">
          <span>© {new Date().getFullYear()}</span>
          <a href="#content" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink">
            {t.top}
            <span aria-hidden="true" className="nudge-up">↑</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
