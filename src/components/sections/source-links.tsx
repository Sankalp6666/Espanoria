import { references, type ReferenceId } from "@/content/references";
import { cn } from "@/lib/cn";

/** Short "Source: …" line linking each claim to the full reference list. */
export function SourceLinks({ ids, className }: { ids: readonly ReferenceId[]; className?: string }) {
  if (ids.length === 0) return null;
  return (
    <p className={cn("text-sm text-ink-muted on-dark:text-navy-200", className)}>
      <span className="font-semibold">{ids.length > 1 ? "Sources: " : "Source: "}</span>
      {ids.map((id, index) => (
        <span key={id}>
          {index > 0 ? "; " : null}
          <a
            href={`#ref-${id}`}
            className="underline decoration-gold-500/70 underline-offset-2 hover:text-terracotta-700 on-dark:hover:text-cream-50"
          >
            {references[id].short}
          </a>
        </span>
      ))}
    </p>
  );
}
