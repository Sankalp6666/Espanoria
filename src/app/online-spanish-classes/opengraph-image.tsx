import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "Live online Spanish classes by Espanoria Learning";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
  return renderOgImage({
    title: "Live Online Spanish Classes",
    subtitle: "IB MYP & DP · Cambridge IGCSE · OxfordAQA · ICSE",
  });
}
