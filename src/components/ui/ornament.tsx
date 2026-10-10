import { cn } from "@/lib/cn";
import { IconStar } from "./icons";

/** A thin gold rule with an eight-pointed star — a quiet section divider. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-3 text-coral-500", className)}>
      <span className="ornament-line h-px w-10 sm:w-14" />
      <IconStar className="size-3.5" />
      <span className="ornament-line ornament-line-end h-px w-10 sm:w-14" />
    </div>
  );
}
