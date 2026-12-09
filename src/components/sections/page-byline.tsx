import Link from "next/link";
import { IconWhatsApp } from "@/components/ui/icons";
import { contact } from "@/content/site";
import { localeInfo, localizeHref, type Locale } from "@/i18n/locales";

type PageBylineProps = {
  locale: Locale;
  /** The words around the values, in the visitor's language. */
  labels: { author: string; reviewed: string; share: string; newTab: string };
  authorName: string;
  authorRole: string;
  /** When the page's facts were last checked, as "YYYY-MM-DD". */
  reviewedOn: string;
  /** The page's title and full address, which the WhatsApp link pre-fills for the sender. */
  pageTitle: string;
  pageUrl: string;
};

/** Month and year in the visitor's language, always with Western digits (0-9) like the rest of the site. */
function monthAndYear(locale: Locale, isoDate: string): string {
  return new Intl.DateTimeFormat(localeInfo[locale].htmlLang, {
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

/**
 * Who wrote a guide page and when it was last checked, plus a link to share it
 * on WhatsApp. Showing the author and the review date helps visitors judge
 * how far to trust the page, and it is part of what search engines look for.
 */
export function PageByline({ locale, labels, authorName, authorRole, reviewedOn, pageTitle, pageUrl }: PageBylineProps) {
  const shareHref = `${contact.whatsapp.share}?text=${encodeURIComponent(`${pageTitle}\n${pageUrl}`)}`;

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
      <p>
        <span className="font-semibold text-heading">{labels.author}</span>{" "}
        <Link
          href={localizeHref(locale, "/about")}
          rel="author"
          className="underline decoration-gold-500/60 underline-offset-4 hover:text-accent"
        >
          {authorName}
        </Link>{" "}
        <span aria-hidden="true">·</span> {authorRole}
      </p>
      <p>
        <span className="font-semibold text-heading">{labels.reviewed}</span>{" "}
        <time dateTime={reviewedOn}>{monthAndYear(locale, reviewedOn)}</time>
      </p>
      <a
        href={shareHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-semibold text-accent underline decoration-gold-500/60 underline-offset-4 hover:decoration-accent"
      >
        <IconWhatsApp className="size-4" />
        {labels.share}
        <span className="sr-only"> {labels.newTab}</span>
      </a>
    </div>
  );
}
