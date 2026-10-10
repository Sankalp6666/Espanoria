"use client";

/*
 * A small beam of light that travels around an element's border.
 * Adapted from Magic UI's Border Beam (MIT licence, https://magicui.design).
 * Hidden by CSS for visitors who prefer reduced motion, so the server and the
 * browser always render the same markup.
 */
import { motion, type MotionStyle } from "motion/react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type BorderBeamProps = {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
  reverse?: boolean;
  className?: string;
};

export function BorderBeam({
  size = 120,
  duration = 9,
  delay = 0,
  colorFrom = "#f7b538",
  colorTo = "#d6407f",
  borderWidth = 2,
  reverse = false,
  className,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] motion-reduce:hidden border-(length:--border-beam-width) border-transparent [mask-clip:padding-box,border-box] mask-intersect mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
      style={{ "--border-beam-width": `${borderWidth}px` } as CSSProperties}
    >
      <motion.div
        className={cn(
          "absolute aspect-square bg-linear-to-l from-(--color-from) via-(--color-to) to-transparent",
          className,
        )}
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            "--color-from": colorFrom,
            "--color-to": colorTo,
          } as MotionStyle
        }
        initial={{ offsetDistance: "0%" }}
        animate={{ offsetDistance: reverse ? ["100%", "0%"] : ["0%", "100%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration, delay: -delay }}
      />
    </div>
  );
}
