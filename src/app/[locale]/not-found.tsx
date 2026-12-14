"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { defaultLocale, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default function NotFound() {
  const { locale } = useParams<{ locale: string }>();
  const current = isLocale(locale) ? locale : defaultLocale;
  const t = dictionaries[current].notFound;

  return (
    <main id="content" className="mx-auto flex min-h-svh max-w-page flex-col items-start justify-center gap-5 px-6">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="text-title font-bold">{t.title}</h1>
      <p className="text-muted">{t.body}</p>
      <Button href={`/${current}`}>{t.back}</Button>
    </main>
  );
}
