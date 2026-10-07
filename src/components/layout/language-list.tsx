"use client";

import { usePathname } from "next/navigation";
import { localeInfo, locales, localizeHref, parsePathname, type Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

type LanguageListProps = {
  /** The page's current language (marked as current in the list). */
  locale: Locale;
  className?: string;
  linkClassName?: string;
};

/** Links to the page the visitor is on, in every language the site is published in. */
export function LanguageList({ locale, className, linkClassName }: LanguageListProps) {
  const { path } = parsePathname(usePathname());

  return (
    <ul className={className}>
      {locales.map((code) => {
        const info = localeInfo[code];
        const isCurrent = code === locale;
        return (
          <li key={code}>
            <a
              href={localizeHref(code, path)}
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
