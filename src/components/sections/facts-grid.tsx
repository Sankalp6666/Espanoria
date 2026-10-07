import type { Fact } from "@/content/types";
import { RichText } from "@/components/ui/rich-text";

/** Key facts (dates, fees, …) as a description list. */
export function FactsGrid({ facts }: { facts: readonly Fact[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-cream-200 bg-cream-200 shadow-card sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label} className="bg-white px-6 py-5">
          <dt className="text-sm font-semibold tracking-[0.12em] text-terracotta-700 uppercase">{fact.label}</dt>
          <dd className="mt-2 text-lg font-semibold text-navy-900">
            <RichText text={fact.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
