import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "Espanoria Learning — Spanish classes and camps for school students";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
  return renderOgImage({
    title: "Spanish classes & camps for school students",
    subtitle: "For IB, Cambridge IGCSE, OxfordAQA & ICSE students",
  });
}
