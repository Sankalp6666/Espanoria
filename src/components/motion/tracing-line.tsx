"use client";

/*
 * A gradient line that fills down a timeline as the visitor scrolls past it.
 * Adapted from Aceternity UI's Tracing Beam (https://ui.aceternity.com),
 * used under the Aceternity licence for end products.
 */
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

export function TracingLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-y-0 ${className ?? ""}`}>
      <motion.div className="tracing-fill size-full origin-top rounded-full" style={{ scaleY }} />
    </div>
  );
}
