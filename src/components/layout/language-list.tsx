"use client";

import { usePathname } from "next/navigation";
import type { Route } from "next";
import { localeInfo, locales, localizeHref, parsePathname, type Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";
import { useSearch } from "./use-search";

type LanguageListProps = {
  /** The page's current language (marked as current in the list). */
  locale: Locale;
  className?: string;
  linkClassName?: string;
};

/** Links to the page the visitor is on, in every language the site is published in. */
export function LanguageList({ locale, className, linkClassName }: LanguageListProps) {
  const { path } = parsePathname(usePathname());
  // Keep e.g. ?interest=summer-camp, so the enquiry form stays pre-filled in the new language.
  const page = `${path}${useSearch()}` as Route;

  return (
    <ul className={className}>
      {locales.map((code) => {
        const info = localeInfo[code];
        const isCurrent = code === locale;
        return (
          <li key={code}>
            <a
              href={localizeHref(code, page)}
              hrefLang={info.htmlLang}
              lang={info.htmlLang}
              aria-current={isCurrent ? "true" : undefined}
              className={cn(linkClassName, isCurrent && "font-semibold underline underline-offset-4")}
            >
              <bdi dir={info.dir}>{info.nativeName}</bdi>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
