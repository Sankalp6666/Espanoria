import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** "ESPAÑORIA" with a small "Learning" beneath, as used in the header and footer. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className="font-serif text-[1.3rem] font-semibold tracking-[0.14em] text-navy-900 uppercase on-dark:text-cream-50 sm:text-[1.45rem]">
        {site.shortName}
      </span>{" "}
      <span className="mt-1 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.42em] text-terracotta-700 on-dark:text-gold-400">
        {site.wordmarkSub}
      </span>
    </span>
  );
}
