/*
 * An endlessly scrolling row (pure CSS, so it also works without JavaScript).
 * Adapted from Magic UI's Marquee (MIT licence, https://magicui.design).
 * Only the first copy is read by screen readers; it stops for reduced motion.
 */
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type MarqueeProps = ComponentPropsWithoutRef<"div"> & {
  children: ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  /** How many copies of the content to place side by side. */
  repeat?: number;
};

export function Marquee({ className, reverse = false, pauseOnHover = false, repeat = 4, children, ...props }: MarqueeProps) {
  return (
    <div
      {...props}
      dir="ltr"
      className={cn(
        "marquee-mask group flex gap-(--gap) overflow-hidden [--duration:36s] [--gap:2.5rem]",
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, index) => (
        <div
          key={index}
          aria-hidden={index > 0 ? true : undefined}
          className={cn(
            "flex shrink-0 animate-marquee items-center justify-around gap-(--gap) motion-reduce:animate-none",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
