import type { Metadata } from "next";
import type { Route } from "next";
import { brand } from "@/content/site";
import type { SeoContent } from "@/content/types";
import { localeInfo, locales, localizeHref, type Locale } from "@/i18n/locales";
import { allowIndexing } from "./site-config";

/**
 * Search-engine instructions for every page. While NEXT_PUBLIC_ALLOW_INDEXING
 * is not "true", every page carries noindex/nofollow.
 */
export const robotsDirectives: Metadata["robots"] = allowIndexing
  ? {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    }
  : {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    };

/** The addresses of one page in every language, for search engines (hreflang). */
export function languageAlternates(path: Route): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [localeInfo[locale].htmlLang, localizeHref(locale, path)])),
    "x-default": path,
  };
}

type PageMetadataInput = {
  locale: Locale;
  /** The page's English address, e.g. "/about". */
  path: Route;
  seo: Pick<SeoContent, "title" | "description" | "keywords">;
  /** Use the title exactly as written (no " | Espanoria Learning" added). */
  absoluteTitle?: boolean;
};

/**
 * Builds complete metadata (canonical URL, languages, Open Graph, Twitter) for
 * one page. The share picture comes from the opengraph-image file next to the page.
 */
export function pageMetadata({ locale, path, seo, absoluteTitle = false }: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? seo.title : `${seo.title} | ${brand.name}`;
  const url = localizeHref(locale, path);

  return {
    title: absoluteTitle ? { absolute: seo.title } : seo.title,
    description: seo.description,
    keywords: [...seo.keywords, brand.name, brand.displayName, "Espanoria", "Españoria"],
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((other) => other !== locale).map((other) => localeInfo[other].ogLocale),
      url,
      title: fullTitle,
      description: seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: seo.description,
    },
  };
}
