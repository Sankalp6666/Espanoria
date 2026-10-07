import { IconCheck } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/cn";

export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-4", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-terracotta-100 text-terracotta-700 on-dark:bg-white/10 on-dark:text-gold-400">
            <IconCheck className="size-4" />
          </span>
          <span className="text-ink on-dark:text-navy-200">
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}
