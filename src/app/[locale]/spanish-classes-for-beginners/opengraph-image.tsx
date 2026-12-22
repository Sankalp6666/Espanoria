import { content } from "@/content";
import { translatedLocales } from "@/i18n/locales";
import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

/** The picture shown when this page is shared (in English: share images cannot draw Indian scripts). */
export const alt = content.landingPages.beginners.seo.shareImage.alt;
export const size = ogImageSize;
export const contentType = ogImageContentType;

/** Drawn once per language when the site is built; any other prefix is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale }));
}

export default function OpengraphImage() {
  return renderOgImage(content.landingPages.beginners.seo.shareImage);
}
