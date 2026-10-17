import Link from "next/link";
import type { Route } from "next";
import { CardSpotlight } from "@/components/motion/card-spotlight";
import { IconArrowRight } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { localizeHref, type Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

export type RelatedPage = {
  title: string;
  text: string;
  /** The English address; it is localised for the page's language here. */
  href: Route;
};

type RelatedPagesProps = {
  locale: Locale;
  pages: readonly RelatedPage[];
  /** Text of the link on each card, e.g. "Learn more". */
  linkLabel: string;
  className?: string;
};

/** Cards that link to other pages of the site. The whole card is clickable. */
export function RelatedPages({ locale, pages, linkLabel, className }: RelatedPagesProps) {
  return (
    <ul className={cn("grid gap-5 sm:grid-cols-2", pages.length === 4 && "lg:grid-cols-4", pages.length === 3 && "lg:grid-cols-3", pages.length > 4 && "lg:grid-cols-3", className)}>
      {pages.map((page) => (
        <li
          key={page.href}
          className="reveal card-premium group relative flex flex-col rounded-2xl border border-line bg-card/80 p-6 shadow-card has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-focus sm:p-7"
        >
          <CardSpotlight />
          <h3 className="text-xl font-semibold sm:text-[1.35rem]">
            <Link
              href={localizeHref(locale, page.href)}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              <RichText text={page.title} />
            </Link>
          </h3>
          <p className="mt-3 text-ink">
            <RichText text={page.text} />
          </p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-accent">
            {linkLabel}
            <IconArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </span>
        </li>
      ))}
    </ul>
  );
}
