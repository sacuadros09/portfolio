import type { MetadataRoute } from "next";
import { caseStudyProjects } from "@/content/projects";
import { locales } from "@/i18n/config";
import { localePath } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

/** Empty until `SITE_URL` is set: a sitemap needs absolute addresses and none is invented. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  if (!base) return [];
  const paths = ["", ...caseStudyProjects.map(({ slug }) => `/projects/${slug}`)];
  const absolute = (path: string) => new URL(path, base).toString();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(localePath(locale, path)),
      alternates: { languages: Object.fromEntries(locales.map((option) => [option, absolute(localePath(option, path))])) },
    })),
  );
}
