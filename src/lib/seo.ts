import type { Metadata } from "next";
import type { Route } from "next";
import { site } from "@/content/site";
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

type PageMetadataInput = {
  /** Page title; " | Espanoria Learning" is added automatically unless `absoluteTitle` is set. */
  title: string;
  description: string;
  path: Route;
  keywords?: readonly string[];
  absoluteTitle?: boolean;
};

/** Builds complete metadata (canonical URL, Open Graph, Twitter) for one page. */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, site.name, "Espanoria", "Españoria"],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
