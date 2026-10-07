/**
 * Deployment settings, read from environment variables in ONE place.
 *
 * NEXT_PUBLIC_* values are inlined when the site is built, so after changing
 * them in your hosting dashboard you must redeploy (no code changes needed).
 * See .env.example for documentation of every variable.
 */

function normaliseSiteUrl(raw: string, source: string): URL {
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    throw new Error(
      `${source} is not a valid URL: "${raw}". Use a full address such as https://espanoria.com`,
    );
  }
  // Keep only the origin and any base path, without a trailing slash.
  url.pathname = url.pathname.replace(/\/+$/, "");
  url.search = "";
  url.hash = "";
  return url;
}

function resolveSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return normaliseSiteUrl(configured, "NEXT_PUBLIC_SITE_URL");

  // Safety net for Vercel if NEXT_PUBLIC_SITE_URL was forgotten. Other hosts
  // simply do not set this variable, so it has no effect there.
  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProductionUrl) {
    return normaliseSiteUrl(vercelProductionUrl, "VERCEL_PROJECT_PRODUCTION_URL");
  }

  // Local development fallback.
  return new URL(`http://localhost:${process.env.PORT ?? "3000"}`);
}

/** The public address of the site, e.g. https://espanoria.com */
export const siteUrl: URL = resolveSiteUrl();

/**
 * Search engines may index the site only when NEXT_PUBLIC_ALLOW_INDEXING is
 * exactly "true". Anything else (including unset) keeps the site hidden.
 */
export const allowIndexing: boolean =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING?.trim().toLowerCase() === "true";

/** Builds an absolute URL on this site from a path such as "/about". */
export function absoluteUrl(path = "/"): string {
  const base = siteUrl.pathname === "/" ? "" : siteUrl.pathname;
  return new URL(`${base}${path.startsWith("/") ? path : `/${path}`}`, siteUrl.origin).toString();
}
