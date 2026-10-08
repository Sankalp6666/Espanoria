import type { Metadata } from "next";
import { content } from "@/content";
import { brand } from "@/content/site";
import { localeInfo, locales, localizeHref } from "@/i18n/locales";
import { Logo } from "@/components/brand/logo";
import { ThemeScript } from "@/components/layout/theme-script";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { Ornament } from "@/components/ui/ornament";
import { RichText } from "@/components/ui/rich-text";
import { fontClassNames } from "@/lib/fonts";
import "./globals.css";

const text = content.ui.notFound;

export const metadata: Metadata = {
  title: `${text.title} | ${brand.name}`,
  robots: { index: false, follow: true },
  manifest: "/manifest.webmanifest",
};

/**
 * Shown for any address that does not exist, in any language. It is in
 * English, with links to the home page in every language.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={fontClassNames("en")} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col bg-paper text-ink">
        <ThemeScript />
        <main id="main" className="bg-azulejo-light flex flex-1 items-center bg-paper-alt">
          <Container size="narrow" className="py-16 text-center sm:py-24">
            <Logo size={96} className="mx-auto" alt={content.ui.logoAlt} />
            <p className="eyebrow mt-8">
              <RichText text={text.eyebrow} />
            </p>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
              <RichText text={text.heading} />
            </h1>
            <Ornament className="mt-6 justify-center" />
            <p className="mx-auto mt-6 max-w-xl text-lg text-ink">
              <RichText text={text.text} />
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink href="/">
                {text.homeLink}
                <IconArrowRight className="size-5" />
              </ButtonLink>
            </div>
            <nav aria-labelledby="not-found-languages" className="mt-12">
              <h2 id="not-found-languages" className="font-sans text-sm font-semibold tracking-[0.14em] text-ink-muted uppercase">
                {content.ui.footer.languages}
              </h2>
              <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
                {locales.map((locale) => (
                  <li key={locale}>
                    <a
                      href={localizeHref(locale, "/")}
                      hrefLang={localeInfo[locale].htmlLang}
                      lang={localeInfo[locale].htmlLang}
                      className="font-semibold text-accent underline underline-offset-4"
                    >
                      {localeInfo[locale].nativeName}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </main>
      </body>
    </html>
  );
}
