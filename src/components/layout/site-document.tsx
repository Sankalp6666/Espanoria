import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { searchEngineCodes } from "@/content/search-engines";
import { brand, contact } from "@/content/site";
import { getContent } from "@/i18n/content";
import { defaultLocale, localeInfo, localizeHref, type Locale } from "@/i18n/locales";
import { JsonLd } from "@/components/seo/json-ld";
import { fontClassNames } from "@/lib/fonts";
import { manifestPath } from "@/lib/manifest";
import { robotsDirectives } from "@/lib/seo";
import { siteUrl } from "@/lib/site-config";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { LazyGsapEffects } from "@/components/motion/gsap-effects-lazy";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Footer } from "./footer";
import { Header } from "./header";
import { SkipLink } from "./skip-link";
import { GoogleTagManager } from "./google-tag-manager";
import { ThemeScript } from "./theme-script";
import { TranslationNotice } from "./translation-notice";
import { WhatsAppButton } from "./whatsapp-button";

const googleVerification =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || searchEngineCodes.google;
const bingVerification =
  process.env.BING_SITE_VERIFICATION?.trim() || searchEngineCodes.bing;

/** Metadata shared by every page in one language (pages add their own on top). */
export async function siteMetadata(locale: Locale): Promise<Metadata> {
  const { site, home } = await getContent(locale);
  const homeHref = localizeHref(locale, "/");
  return {
    metadataBase: siteUrl,
    title: { default: home.seo.title, template: `%s | ${brand.name}` },
    description: site.description,
    applicationName: brand.name,
    manifest: manifestPath(locale),
    authors: [{ name: brand.founder.name, url: contact.linkedin.href }],
    creator: brand.founder.name,
    publisher: brand.name,
    category: "education",
    robots: robotsDirectives,
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: localeInfo[locale].ogLocale,
      url: homeHref,
      title: brand.name,
      description: site.description,
    },
    twitter: { card: "summary_large_image" },
    verification: {
      ...(googleVerification ? { google: googleVerification } : {}),
      ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
    },
  };
}

export const siteViewport: Viewport = {
  themeColor: "#13213f",
  colorScheme: "light dark",
};

/** The whole HTML page around every page's content, in one language. */
export async function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { site, ui } = await getContent(locale);
  const info = localeInfo[locale];

  return (
    <html
      lang={info.htmlLang}
      dir={info.dir}
      data-scroll-behavior="smooth"
      className={fontClassNames(locale)}
      // The theme script sets data-theme here before React loads.
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col bg-paper text-ink">
        <ThemeScript />
        <GoogleTagManager />
        <MotionProvider>
        <SkipLink label={ui.skipLink} />
        <Header locale={locale} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {locale === defaultLocale ? null : (
            <TranslationNotice text={ui.language.translatedNotice} readInEnglish={ui.language.readInEnglish} />
          )}
          {children}
        </main>
        <Footer locale={locale} />
        <WhatsAppButton
          labels={{
            region: ui.quickContact,
            chat: ui.chatWithUs,
            chatOnWhatsapp: ui.chatOnWhatsapp,
            newTab: ui.newTab,
          }}
        />
        <JsonLd data={[organizationJsonLd(locale, site), websiteJsonLd(locale)]} />
        <LazyGsapEffects />
        </MotionProvider>
      </body>
    </html>
  );
}
