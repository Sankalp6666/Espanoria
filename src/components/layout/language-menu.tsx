"use client";

import { localeInfo, type Locale } from "@/i18n/locales";
import { IconGlobe } from "@/components/ui/icons";
import { LanguageList } from "./language-list";

type LanguageMenuProps = {
  locale: Locale;
  labels: { label: string; menuTitle: string };
};

/**
 * The language button in the header. The list opens as a native popover:
 * it closes with Escape or a click outside, without extra JavaScript.
 */
export function LanguageMenu({ locale, labels }: LanguageMenuProps) {
  return (
    <>
      <button
        type="button"
        popoverTarget="language-menu"
        className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-heading/15 bg-card/70 px-3 text-heading transition-colors hover:border-heading/40"
      >
        <IconGlobe className="size-5" />
        <span className="sr-only">{labels.label}: </span>
        {/* Icon only on phones and at 1024–1279px, where the full menu needs the room. */}
        <span lang={localeInfo[locale].htmlLang} className="text-[0.95rem] font-semibold max-sm:sr-only lg:max-xl:sr-only">
          {localeInfo[locale].nativeName}
        </span>
      </button>

      <div
        id="language-menu"
        popover="auto"
        aria-label={labels.label}
        className="fixed inset-auto end-3 top-[4.25rem] m-0 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl border border-line bg-card p-4 text-ink shadow-lift sm:end-6 sm:top-[5.25rem]"
      >
        <p className="text-sm font-semibold text-ink-muted">{labels.menuTitle}</p>
        <LanguageList
          locale={locale}
          className="mt-3 grid grid-cols-2 gap-1"
          linkClassName="block rounded-lg px-3 py-2 text-heading hover:bg-paper-alt"
        />
      </div>
    </>
  );
}
