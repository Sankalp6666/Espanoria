"use client";

/*
 * Scroll animations powered by GSAP and its ScrollTrigger plugin.
 * Rendered once in the page shell; it re-runs on every page change.
 *
 * Content is never hidden without JavaScript: elements are only prepared for
 * an entrance once this script runs, and only if they are still below the
 * fold. Hidden-for-now elements use opacity (not visibility), so keyboard
 * focus and screen readers still reach them. Nothing runs for visitors who
 * ask their device for reduced motion.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const belowFold = (element: Element) => element.getBoundingClientRect().top > window.innerHeight * 0.9;

export function GsapEffects() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = document.documentElement;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        root.classList.add("gsap-on");
        const start = root.dir === "rtl" ? -1 : 1;

        // 1. Cards, list items and section headings rise in, in small staggered batches.
        const items = gsap.utils
          .toArray<HTMLElement>(".reveal, [data-reveal]")
          .filter((element) => belowFold(element) && !element.closest("[data-gsap-compare]"));
        if (items.length > 0) {
          gsap.set(items, { opacity: 0, y: 40 });
          ScrollTrigger.batch(items, {
            start: "top 88%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.09, overwrite: true }),
          });
        }

        // 2. "Rote route" vs "our way": each row's two sides slide in from opposite edges.
        gsap.utils.toArray<HTMLElement>("[data-gsap-compare] > li").forEach((row) => {
          if (!belowFold(row)) return;
          const [rote, ours] = Array.from(row.children);
          const timeline = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true } });
          timeline
            .from(row, { opacity: 0, duration: 0.5, ease: "power1.out" })
            .from(rote ?? row, { x: -48 * start, opacity: 0, duration: 0.6, ease: "power3.out" }, 0)
            .from(ours ?? row, { x: 48 * start, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.15);
        });

        // 3. The verb endings (-o, -as, -a…) pop in one after another.
        gsap.utils.toArray<HTMLElement>("[data-gsap-endings]").forEach((table) => {
          const endings = table.querySelectorAll("strong");
          if (!belowFold(table) || endings.length === 0) return;
          gsap.from(endings, {
            scrollTrigger: { trigger: table, start: "top 75%", once: true },
            opacity: 0,
            y: -14,
            scale: 1.6,
            duration: 0.55,
            ease: "back.out(2.2)",
            stagger: 0.12,
          });
        });

        // 4. Statistics count up from zero (only values with a single number in them).
        gsap.utils.toArray<HTMLElement>("[data-count-up]").forEach((element) => {
          const text = element.textContent ?? "";
          const numbers = text.match(/\d+/g);
          if (!numbers || numbers.length !== 1 || !belowFold(element)) return;
          const target = Number(numbers[0]);
          const [before, after] = text.split(numbers[0]);
          const counter = { value: 0 };
          element.textContent = `${before}0${after}`;
          gsap.to(counter, {
            value: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 85%", once: true },
            onUpdate: () => {
              element.textContent = `${before}${Math.round(counter.value)}${after}`;
            },
          });
        });

        // 5. A gentle parallax on decorative hero art (larger screens only).
        if (window.matchMedia("(min-width: 64rem)").matches) {
          gsap.utils.toArray<HTMLElement>("[data-gsap-parallax]").forEach((element) => {
            gsap.to(element, {
              yPercent: -12,
              ease: "none",
              scrollTrigger: { trigger: element, start: "top top+=80", end: "bottom top", scrub: 0.6 },
            });
          });
        }

        return () => root.classList.remove("gsap-on");
      });

      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
