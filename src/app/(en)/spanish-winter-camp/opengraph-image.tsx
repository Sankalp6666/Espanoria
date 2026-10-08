import { content } from "@/content";
import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

/** The picture shown when this page is shared. */
export const alt = content.winterCamp.seo.shareImage.alt;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
  return renderOgImage(content.winterCamp.seo.shareImage);
}
