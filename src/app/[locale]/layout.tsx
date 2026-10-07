import { SiteDocument, siteMetadata, siteViewport } from "@/components/layout/site-document";
import { translatedLocales } from "@/i18n/locales";
import { localeParam } from "@/i18n/params";
import "../globals.css";

/** Every translated language is built ahead of time; any other prefix is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">) {
  return siteMetadata(await localeParam(params));
}

export const viewport = siteViewport;

/** Root layout for the translated sites, e.g. /hi, /ta/about. */
export default async function TranslatedLayout({ children, params }: LayoutProps<"/[locale]">) {
  return <SiteDocument locale={await localeParam(params)}>{children}</SiteDocument>;
}
