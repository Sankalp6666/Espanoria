import type { MetadataRoute } from "next";
import type { Route } from "next";
import { pageDate } from "@/content/page-dates";
import { locales, localizeHref } from "@/i18n/locales";
import { languageAlternates } from "@/lib/seo";
import { absoluteUrl, allowIndexing } from "@/lib/site-config";

type SitemapPage = {
  path: Route;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

const pages: readonly SitemapPage[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/online-spanish-classes", changeFrequency: "monthly", priority: 0.9 },
  { path: "/spanish-summer-camp", changeFrequency: "monthly", priority: 0.9 },
  { path: "/spanish-winter-camp", changeFrequency: "monthly", priority: 0.9 },
  { path: "/ib-spanish-classes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/igcse-spanish-classes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/icse-spanish-classes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cbse-spanish-classes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/dele-exam-preparation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/spanish-classes-for-kids", changeFrequency: "monthly", priority: 0.8 },
  { path: "/spanish-classes-gurugram", changeFrequency: "monthly", priority: 0.8 },
  { path: "/online-spanish-tutor", changeFrequency: "monthly", priority: 0.8 },
  { path: "/spanish-classes-for-beginners", changeFrequency: "monthly", priority: 0.8 },
  { path: "/spanish-class-fees", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "yearly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
];

/**
 * Lists every page in every language for search engines, each with links to
 * its other language versions — only once indexing is switched on.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];
  // English pages first (the pages parents search for), then each other
  // language in turn, so a crawler reading from the top reaches them first.
  return locales.flatMap((locale) =>
    pages.map((page) => {
      const languages = Object.fromEntries(
        Object.entries(languageAlternates(page.path)).map(([language, href]) => [language, absoluteUrl(href)]),
      );
      const modified = pageDate(page.path);
      return {
        url: absoluteUrl(localizeHref(locale, page.path)),
        ...(modified ? { lastModified: modified } : {}),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages },
      };
    }),
  );
}
