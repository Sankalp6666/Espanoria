"use client";

/*
 * Slow beams of light drifting across a dark section (decorative).
 * Adapted from Aceternity UI's Background Beams (https://ui.aceternity.com),
 * used under the Aceternity licence for end products: fewer beams, brand
 * colours, unique ids per instance, drawn only after the page has loaded,
 * and still (no movement) for visitors who prefer reduced motion.
 */
import { motion, useReducedMotion } from "motion/react";
import { memo, useEffect, useId, useState } from "react";

const PATHS = [
  "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875",
  "M-352 -221C-352 -221 -284 184 180 311C644 438 712 843 712 843",
  "M-324 -253C-324 -253 -256 152 208 279C672 406 740 811 740 811",
  "M-296 -285C-296 -285 -228 120 236 247C700 374 768 779 768 779",
  "M-268 -317C-268 -317 -200 88 264 215C728 342 796 747 796 747",
  "M-240 -349C-240 -349 -172 56 292 183C756 310 824 715 824 715",
  "M-212 -381C-212 -381 -144 24 320 151C784 278 852 683 852 683",
  "M-184 -413C-184 -413 -116 -8 348 119C812 246 880 651 880 651",
  "M-156 -445C-156 -445 -88 -40 376 87C840 214 908 619 908 619",
  "M-128 -477C-128 -477 -60 -72 404 55C868 182 936 587 936 587",
  "M-100 -509C-100 -509 -32 -104 432 23C896 150 964 555 964 555",
  "M-72 -541C-72 -541 -4 -136 460 -9C924 118 992 523 992 523",
  "M-44 -573C-44 -573 24 -168 488 -41C952 86 1020 491 1020 491",
];

/** Deterministic pseudo-random numbers, so every visit looks the same. */
const seeded = (index: number, salt: number) => {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const BackgroundBeams = memo(function BackgroundBeams({ className }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      <svg
        className="absolute inset-0 size-full"
        width="100%"
        height="100%"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {PATHS.map((path, index) => (
          <path key={`track-${index}`} d={path} stroke="rgb(216 182 94 / 0.06)" strokeWidth="0.5" />
        ))}
        {PATHS.map((path, index) => (
          <motion.path key={`beam-${index}`} d={path} stroke={`url(#${id}-beam-${index})`} strokeOpacity="0.55" strokeWidth="0.6" />
        ))}
        <defs>
          {PATHS.map((_, index) => (
            <motion.linearGradient
              id={`${id}-beam-${index}`}
              key={`gradient-${index}`}
              initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={
                reduceMotion
                  ? { x1: "40%", x2: "38%", y1: "40%", y2: "44%" }
                  : {
                      x1: ["0%", "100%"],
                      x2: ["0%", "95%"],
                      y1: ["0%", "100%"],
                      y2: ["0%", `${93 + seeded(index, 1) * 8}%`],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: seeded(index, 2) * 10 + 12,
                      ease: "easeInOut",
                      repeat: Infinity,
                      delay: seeded(index, 3) * 10,
                    }
              }
            >
              <stop stopColor="#f7b538" stopOpacity="0" />
              <stop stopColor="#f7b538" />
              <stop offset="35%" stopColor="#f59ec2" />
              <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
            </motion.linearGradient>
          ))}
        </defs>
      </svg>
    </div>
  );
});
