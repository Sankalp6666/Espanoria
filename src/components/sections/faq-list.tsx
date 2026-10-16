import Link from "next/link";
import type { FaqItem } from "@/content/types";
import { localizeHref, type Locale } from "@/i18n/locales";
import { RichText } from "@/components/ui/rich-text";

type FaqListProps = {
  items: readonly FaqItem[];
  /** Needed only when an item has an `href`: the page language and the link's text. */
  locale?: Locale;
  linkLabel?: string;
};

/** Questions and answers using native <details>, so it works without JavaScript. */
export function FaqList({ items, locale, linkLabel }: FaqListProps) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-card/80 shadow-card">
      {items.map((item) => (
        <details key={item.question} className="group px-5 sm:px-7">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-serif text-lg font-semibold text-heading sm:text-xl [&::-webkit-details-marker]:hidden">
            <span>
              <RichText text={item.question} />
            </span>
            <span
              aria-hidden="true"
              className="mt-1 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-gold-500/60 text-accent transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <div className="pb-6 text-ink">
            <p>
              <RichText text={item.answer} />
            </p>
            {item.href && locale && linkLabel ? (
              <p className="mt-3">
                <Link
                  href={localizeHref(locale, item.href)}
                  className="font-semibold text-accent underline decoration-gold-500/70 decoration-2 underline-offset-4 hover:text-heading"
                >
                  {linkLabel}
                </Link>
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
