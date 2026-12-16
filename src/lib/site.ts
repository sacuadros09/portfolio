/**
 * The public address of the site, from the `SITE_URL` environment variable at build time
 * (for example `https://example.com`). It is not written anywhere in the code: until the
 * owner chooses the production domain it stays unset, and canonical, hreflang, the sitemap
 * and absolute Open Graph URLs are simply left out instead of pointing somewhere invented.
 */
export function siteUrl(): URL | null {
  const raw = process.env.SITE_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}
