import {
  Fraunces,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Gujarati,
  Noto_Sans_Gurmukhi,
  Noto_Sans_Kannada,
  Noto_Sans_Malayalam,
  Noto_Sans_Oriya,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
  Source_Sans_3,
} from "next/font/google";
import type { Locale } from "@/i18n/locales";

/*
 * Fonts are downloaded at build time and served from this website (no calls
 * to Google from visitors' browsers). Latin text uses Fraunces and Source Sans 3;
 * each Indian language also gets a matching Noto font for its own script.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-sans",
  display: "swap",
});

// Only the current language's script font is attached to the page, and the
// browser downloads it only when that script's letters appear.
// (Font options must be written out in full for each font.)
const devanagari = Noto_Sans_Devanagari({ variable: "--font-script", display: "optional", preload: false });
const bengali = Noto_Sans_Bengali({ variable: "--font-script", display: "optional", preload: false });
const telugu = Noto_Sans_Telugu({ variable: "--font-script", display: "optional", preload: false });
const tamil = Noto_Sans_Tamil({ variable: "--font-script", display: "optional", preload: false });
const gujarati = Noto_Sans_Gujarati({ variable: "--font-script", display: "optional", preload: false });
const kannada = Noto_Sans_Kannada({ variable: "--font-script", display: "optional", preload: false });
const malayalam = Noto_Sans_Malayalam({ variable: "--font-script", display: "optional", preload: false });
const gurmukhi = Noto_Sans_Gurmukhi({ variable: "--font-script", display: "optional", preload: false });
const oriya = Noto_Sans_Oriya({ variable: "--font-script", display: "optional", preload: false });
// Urdu's Nastaliq font is set up in globals.css instead, where it can be
// limited to Arabic-script letters and placed ahead of the Latin fonts.
const scriptFonts: Record<Exclude<Locale, "en" | "ur">, { variable: string }> = {
  hi: devanagari,
  mr: devanagari,
  bn: bengali,
  as: bengali,
  te: telugu,
  ta: tamil,
  gu: gujarati,
  kn: kannada,
  ml: malayalam,
  pa: gurmukhi,
  or: oriya,
};

/** Class names that make the right fonts available on <html> for a language. */
export function fontClassNames(locale: Locale): string {
  const base = `${fraunces.variable} ${sourceSans.variable}`;
  return locale === "en" || locale === "ur" ? base : `${base} ${scriptFonts[locale].variable}`;
}
