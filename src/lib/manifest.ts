import type { MetadataRoute } from "next";
import { brand } from "@/content/site";
import { getContent } from "@/i18n/content";
import { defaultLocale, localeInfo, localizeHref, type Locale } from "@/i18n/locales";

/** Address of the web app manifest for one language. */
export function manifestPath(locale: Locale): string {
  return locale === defaultLocale ? "/manifest.webmanifest" : `/${locale}/manifest.webmanifest`;
}

/**
 * Web app manifest: name, colours and icons when the site is saved to a home
 * screen. Each language has its own, so the saved site opens in that language.
 */
export async function manifestResponse(locale: Locale): Promise<Response> {
  const { site } = await getContent(locale);
  const info = localeInfo[locale];
  const manifest: MetadataRoute.Manifest = {
    name: brand.displayName,
    short_name: brand.shortName,
    description: site.description,
    start_url: localizeHref(locale, "/"),
    scope: "/",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#13213f",
    lang: info.htmlLang,
    dir: info.dir,
    icons: [
      { src: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icons/icon-512.png", type: "image/png", sizes: "512x512" },
      { src: "/icons/icon-maskable-512.png", type: "image/png", sizes: "512x512", purpose: "maskable" },
    ],
  };
  return Response.json(manifest, { headers: { "Content-Type": "application/manifest+json" } });
}
