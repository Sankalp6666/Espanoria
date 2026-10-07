import type { FaqItem } from "@/content/types";
import { RichText } from "@/components/ui/rich-text";

/** Questions and answers using native <details>, so it works without JavaScript. */
export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-cream-200 rounded-2xl border border-cream-200 bg-white/80 shadow-card">
      {items.map((item) => (
        <details key={item.question} className="group px-5 sm:px-7">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-serif text-lg font-semibold text-navy-900 sm:text-xl [&::-webkit-details-marker]:hidden">
            <span>
              <RichText text={item.question} />
            </span>
            <span
              aria-hidden="true"
              className="mt-1 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-gold-500/60 text-terracotta-700 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="pb-6 text-ink">
            <RichText text={item.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}
