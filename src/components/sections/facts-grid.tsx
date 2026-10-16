import Link from "next/link";
import type { Fact } from "@/content/types";
import { localizeHref, type Locale } from "@/i18n/locales";
import { RichText } from "@/components/ui/rich-text";

/** Key facts (dates, fees, …) as a description list. A fact with an `href` links to that page. */
export function FactsGrid({ facts, locale }: { facts: readonly Fact[]; locale: Locale }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-card sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label} className="bg-card px-6 py-5">
          <dt className="text-sm font-semibold tracking-[0.12em] text-accent uppercase">{fact.label}</dt>
          <dd className="mt-2 text-lg font-semibold text-heading">
            {fact.href ? (
              <Link
                href={localizeHref(locale, fact.href)}
                className="underline decoration-gold-500/70 decoration-2 underline-offset-4 transition-colors hover:text-accent"
              >
                <RichText text={fact.value} />
              </Link>
            ) : (
              <RichText text={fact.value} />
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
