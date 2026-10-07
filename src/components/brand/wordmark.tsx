import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

/** "ESPAÑORIA" with a small "Learning" beneath, as used in the header and footer. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        lang="es"
        className="font-serif text-[1.3rem] font-semibold tracking-[0.14em] text-heading uppercase on-dark:text-cream-50 sm:text-[1.45rem]"
      >
        {brand.shortName}
      </span>{" "}
      <span
        lang="en"
        className="mt-1 font-sans text-[0.62rem] font-semibold tracking-[0.42em] text-accent uppercase on-dark:text-gold-400"
      >
        {brand.wordmarkSub}
      </span>
    </span>
  );
}
