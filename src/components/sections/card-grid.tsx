import { CardSpotlight } from "@/components/motion/card-spotlight";
import type { ReferenceId } from "@/content/references";
import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/cn";
import { SourceLinks, type SourceLabels } from "./source-links";

export type GridCard = {
  title: string;
  text: string;
  eyebrow?: string;
  sources?: readonly ReferenceId[];
};

type CardGridProps = {
  items: readonly GridCard[];
  columns?: 2 | 3 | 4;
  /** "light" cards on paper/sand backgrounds, "dark" inside navy sections. */
  variant?: "light" | "dark";
  /** Needed when cards cite sources. */
  sourceLabels?: SourceLabels;
  className?: string;
};

export function CardGrid({ items, columns = 3, variant = "light", sourceLabels, className }: CardGridProps) {
  return (
    <ul
      className={cn(
        "grid gap-5 sm:grid-cols-2",
        variant === "light" && "accent-cycle",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item.title}
          className={cn(
            "reveal flex flex-col rounded-2xl p-6 sm:p-7",
            variant === "light"
              ? "card-premium border border-line bg-card/80 shadow-card"
              : "border border-white/10 bg-white/5",
          )}
        >
          {variant === "light" ? <CardSpotlight /> : null}
          {item.eyebrow ? (
            <p className="eyebrow">
              <RichText text={item.eyebrow} />
            </p>
          ) : null}
          <h3 className={cn("text-xl font-semibold sm:text-[1.35rem]", item.eyebrow && "mt-2")}>
            <RichText text={item.title} />
          </h3>
          <p className="mt-3 text-ink on-dark:text-navy-200">
            <RichText text={item.text} />
          </p>
          {item.sources && sourceLabels ? (
            <SourceLinks ids={item.sources} labels={sourceLabels} className="mt-auto pt-4" />
          ) : null}
        </li>
      ))}
    </ul>
  );
}
