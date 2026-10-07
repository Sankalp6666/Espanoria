import type { MetadataRoute } from "next";
import { absoluteUrl, allowIndexing } from "@/lib/site-config";

/**
 * robots.txt. While NEXT_PUBLIC_ALLOW_INDEXING is not "true", all crawling is
 * disallowed (e.g. on the temporary *.vercel.app address).
 */
export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
