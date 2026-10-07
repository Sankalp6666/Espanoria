import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "About Astha Sachdeva, founder of Espanoria Learning";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
  return renderOgImage({
    title: "Meet Astha Sachdeva",
    subtitle: "An experienced Spanish teacher of international curricula",
  });
}
