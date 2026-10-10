import type { CardContent } from "@/content/types";
import { RichText } from "@/components/ui/rich-text";

/** Numbered steps, side by side on wide screens. */
export function Steps({ steps }: { steps: readonly CardContent[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="reveal card-premium rounded-2xl border border-line bg-card/80 p-6 shadow-card sm:p-7">
          <span
            aria-hidden="true"
            className="badge-gradient inline-flex size-11 items-center justify-center rounded-full font-serif text-xl"
          >
            {index + 1}
          </span>
          <h3 className="mt-4 text-xl font-semibold">
            <RichText text={step.title} />
          </h3>
          <p className="mt-2 text-ink">
            <RichText text={step.text} />
          </p>
        </li>
      ))}
    </ol>
  );
}
