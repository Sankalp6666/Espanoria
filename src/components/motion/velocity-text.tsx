"use client";

/*
 * A band of large Spanish words that drifts sideways and speeds up with
 * scrolling (decorative; screen readers skip it).
 * Adapted from UI Layouts' Scroll Text Marquee (MIT licence, https://www.ui-layouts.com).
 */
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";

/** Wraps a value into the range [min, max) — from @motionone/utils. */
const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

export function VelocityText({ text, baseVelocity = -2.5 }: { text: string; baseVelocity?: number }) {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3], { clamp: false });
  const x = useTransform(baseX, (value) => `${wrap(-25, -50, value)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) direction.current = -1;
    else if (velocityFactor.get() > 0) direction.current = 1;
    moveBy += direction.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div aria-hidden="true" dir="ltr" lang="es" className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex flex-nowrap gap-10 whitespace-nowrap" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <span key={copy} className="velocity-text block font-serif text-[13vw] leading-none italic sm:text-[8vw]">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
