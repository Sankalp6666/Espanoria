/**
 * The languages the website is published in. English is the original; every
 * other language has its own address prefix, e.g. /hi/about for Hindi.
 * This file is safe to use in both server and browser code.
 */
import type { Route } from "next";

export const locales = ["en", "hi", "bn", "mr", "te", "ta", "gu", "kn", "ml", "pa", "or", "as", "ur"] as const;

export type Locale = (typeof locales)[number];
export type TranslatedLocale = Exclude<Locale, "en">;

export const defaultLocale = "en" satisfies Locale;

export const translatedLocales = locales.filter(
  (locale): locale is TranslatedLocale => locale !== defaultLocale,
);

type LocaleInfo = {
  /** The language's name in its own script, as shown in the language menu. */
  nativeName: string;
  englishName: string;
  /** Value for <html lang> and hreflang. */
  htmlLang: string;
  /** Value for Open Graph's og:locale. */
  ogLocale: string;
  dir: "ltr" | "rtl";
};

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { nativeName: "English", englishName: "English", htmlLang: "en-IN", ogLocale: "en_IN", dir: "ltr" },
  hi: { nativeName: "हिन्दी", englishName: "Hindi", htmlLang: "hi-IN", ogLocale: "hi_IN", dir: "ltr" },
  bn: { nativeName: "বাংলা", englishName: "Bengali", htmlLang: "bn-IN", ogLocale: "bn_IN", dir: "ltr" },
  mr: { nativeName: "मराठी", englishName: "Marathi", htmlLang: "mr-IN", ogLocale: "mr_IN", dir: "ltr" },
  te: { nativeName: "తెలుగు", englishName: "Telugu", htmlLang: "te-IN", ogLocale: "te_IN", dir: "ltr" },
  ta: { nativeName: "தமிழ்", englishName: "Tamil", htmlLang: "ta-IN", ogLocale: "ta_IN", dir: "ltr" },
  gu: { nativeName: "ગુજરાતી", englishName: "Gujarati", htmlLang: "gu-IN", ogLocale: "gu_IN", dir: "ltr" },
  kn: { nativeName: "ಕನ್ನಡ", englishName: "Kannada", htmlLang: "kn-IN", ogLocale: "kn_IN", dir: "ltr" },
  ml: { nativeName: "മലയാളം", englishName: "Malayalam", htmlLang: "ml-IN", ogLocale: "ml_IN", dir: "ltr" },
  pa: { nativeName: "ਪੰਜਾਬੀ", englishName: "Punjabi", htmlLang: "pa-IN", ogLocale: "pa_IN", dir: "ltr" },
  or: { nativeName: "ଓଡ଼ିଆ", englishName: "Odia", htmlLang: "or-IN", ogLocale: "or_IN", dir: "ltr" },
  as: { nativeName: "অসমীয়া", englishName: "Assamese", htmlLang: "as-IN", ogLocale: "as_IN", dir: "ltr" },
  ur: { nativeName: "اردو", englishName: "Urdu", htmlLang: "ur-IN", ogLocale: "ur_IN", dir: "rtl" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/**
 * The address of a page in the given language: "/about" stays "/about" in
 * English and becomes "/hi/about" in Hindi. Query strings and #anchors are kept.
 */
export function localizeHref(locale: Locale, href: Route): Route {
  if (locale === defaultLocale || !href.startsWith("/")) return href;
  const suffixStart = href.search(/[?#]/);
  const path = suffixStart === -1 ? href : href.slice(0, suffixStart);
  const suffix = suffixStart === -1 ? "" : href.slice(suffixStart);
  return `/${locale}${path === "/" ? "" : path}${suffix}` as Route;
}

/** Splits a browser path such as "/hi/about" into its language and the English path ("/about"). */
export function parsePathname(pathname: string): { locale: Locale; path: Route } {
  const [, first = "", ...rest] = pathname.split("/");
  if (first !== defaultLocale && isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}` as Route };
  }
  return { locale: defaultLocale, path: (pathname || "/") as Route };
}
