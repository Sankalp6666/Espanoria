import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "Spanish Summer Camp by Espanoria Learning";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
  return renderOgImage({
    title: "Spanish Summer Camp",
    subtitle: "Games, songs, stories and culture, taught for real understanding",
  });
}
