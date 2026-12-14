import { notFound } from "next/navigation";
import { defaultLocale, isLocale } from "@/i18n/config";

export default async function HeroLabPage({ searchParams }: PageProps<"/lab/hero">) {
  // Inlined at build time, so the preview does not exist in a normal build.
  if (process.env.LAB_ENABLED === "1") {
    const { lang } = await searchParams;
    const { default: HeroPreview } = await import("./HeroPreview");
    return <HeroPreview locale={typeof lang === "string" && isLocale(lang) ? lang : defaultLocale} />;
  }
  notFound();
}
