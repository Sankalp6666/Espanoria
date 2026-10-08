import { SiteDocument, siteMetadata, siteViewport } from "@/components/layout/site-document";
import "../globals.css";

export function generateMetadata() {
  return siteMetadata("en");
}
export const viewport = siteViewport;

/** Root layout for the English site (addresses without a language prefix). */
export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
