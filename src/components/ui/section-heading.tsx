import { cn } from "@/lib/cn";
import { RichText } from "./rich-text";

type SectionHeadingProps = {
  /** id for the heading element (pair it with Section's labelledBy). */
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div data-reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="eyebrow section-eyebrow">
          <RichText text={eyebrow} />
        </p>
      ) : null}
      <h2 id={id} className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem]">
        <RichText text={title} />
      </h2>
      {intro ? (
        <p className="mt-5 text-lg text-ink-muted on-dark:text-navy-200">
          <RichText text={intro} />
        </p>
      ) : null}
    </div>
  );
}
