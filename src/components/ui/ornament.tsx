import { cn } from "@/lib/cn";
import { IconStar } from "./icons";

/** A thin gold rule with an eight-pointed star — a quiet section divider. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-3 text-gold-500", className)}>
      <span className="h-px w-10 bg-current opacity-70 sm:w-14" />
      <IconStar className="size-3.5" />
      <span className="h-px w-10 bg-current opacity-70 sm:w-14" />
    </div>
  );
}
