"use client";

/*
 * A soft colour spotlight that follows the pointer across a card.
 * Technique adapted from Magic UI's Magic Card (MIT licence, https://magicui.design):
 * the pointer position is smoothed with Motion springs and drawn as a radial
 * gradient in the card's own background (see .card-spotlight in globals.css),
 * so it never sits on top of the card's text.
 */
import { useMotionValue, useMotionValueEvent, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

export function CardSpotlight() {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const smoothX = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const smoothY = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });

  useEffect(() => {
    const card = ref.current?.parentElement;
    if (!card || !window.matchMedia("(hover: hover)").matches) return;
    card.classList.add("card-spotlight");
    const move = (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
    };
    const leave = () => {
      x.set(-400);
      y.set(-400);
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    return () => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
      card.classList.remove("card-spotlight");
    };
  }, [x, y]);

  useMotionValueEvent(smoothX, "change", (value) => ref.current?.parentElement?.style.setProperty("--spot-x", `${value}px`));
  useMotionValueEvent(smoothY, "change", (value) => ref.current?.parentElement?.style.setProperty("--spot-y", `${value}px`));

  return <span ref={ref} hidden />;
}
