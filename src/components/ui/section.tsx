import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionTone = "paper" | "sand" | "navy";

const toneClasses: Record<SectionTone, string> = {
  paper: "bg-cream-50",
  sand: "bg-cream-100",
  navy: "theme-dark bg-navy-900 bg-azulejo",
};

type SectionProps = {
  children: ReactNode;
  /** id of the section heading, so screen readers can name the region. */
  labelledBy?: string;
  id?: string;
  tone?: SectionTone;
  className?: string;
};

export function Section({ children, labelledBy, id, tone = "paper", className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-16 sm:py-20 lg:py-24", toneClasses[tone], className)}
    >
      {children}
    </section>
  );
}
