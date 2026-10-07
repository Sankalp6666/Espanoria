import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "Spanish Winter Camp by Espanoria Learning";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
  return renderOgImage({
    title: "Spanish Winter Camp",
    subtitle: "Festive traditions, stories, songs and games in Spanish",
  });
}
