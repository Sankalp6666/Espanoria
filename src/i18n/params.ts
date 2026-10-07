import { notFound } from "next/navigation";
import { isLocale, type TranslatedLocale } from "./locales";

/** Reads the language from a /[locale]/… address (anything unexpected is a 404). */
export async function localeParam(params: Promise<{ locale: string }>): Promise<TranslatedLocale> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  return locale;
}
