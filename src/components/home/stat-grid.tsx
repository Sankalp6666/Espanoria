import type { ReferenceId } from "@/content/references";
import { SourceLinks, type SourceLabels } from "@/components/sections/source-links";

type Stat = { value: string; label: string; sources: readonly ReferenceId[] };

/** Big, simple figures with their sources (designed for navy sections). */
export function StatGrid({ stats, sourceLabels }: { stats: readonly Stat[]; sourceLabels: SourceLabels }) {
  return (
    <dl className="grid gap-5 xs:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="reveal flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
          <dt className="order-2 mt-2 text-navy-200">{stat.label}</dt>
          <dd className="order-1 font-serif text-4xl font-semibold text-gradient-warm sm:text-[2.6rem]">
            {/* The visible number counts up (GSAP); screen readers get the final value. */}
            <span aria-hidden="true" data-count-up>
              {stat.value}
            </span>
            <span className="sr-only">{stat.value}</span>
          </dd>
          <dd className="order-3 mt-auto pt-3">
            <SourceLinks ids={stat.sources} labels={sourceLabels} className="text-xs" />
          </dd>
        </div>
      ))}
    </dl>
  );
}
