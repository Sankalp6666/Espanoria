"use client";

/*
 * Reading-progress bar along the bottom of the header.
 * Adapted from Magic UI's Scroll Progress (MIT licence, https://magicui.design).
 */
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-0.5 origin-left bg-(image:--gradient-line) rtl:origin-right"
      style={{ scaleX }}
    />
  );
}
