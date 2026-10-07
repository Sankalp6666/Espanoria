import type { MetadataRoute } from "next";
import type { Route } from "next";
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
  { path: "/about", changeFrequency: "yearly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
];

/** Lists every page for search engines — only once indexing is switched on. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];
  return pages.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
