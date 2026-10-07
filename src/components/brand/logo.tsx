import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  /** Width and height in pixels (ignored when `fluid` is set). */
  size: number;
  /** Fill the width of the parent element instead of using a fixed size. */
  fluid?: boolean;
  className?: string;
  /** Load the image early (use for the large logo at the top of the home page). */
  priority?: boolean;
  /**
   * Alternative text. Leave empty when the logo sits next to the written
   * brand name (e.g. inside a link that already says "Espanoria Learning").
   */
  alt?: string;
};

/**
 * The ESPAÑORIA logo. Until the real logo file is added in
 * src/content/site.ts, a placeholder emblem in the brand colours is shown.
 */
export function Logo({ size, fluid = false, className, priority = false, alt = "" }: LogoProps) {
  const sizing = fluid ? undefined : { width: size, height: size };
  const classes = cn("shrink-0", fluid && "h-auto w-full", className);

  if (site.logo) {
    return (
      <Image
        src={site.logo.src}
        width={site.logo.width}
        height={site.logo.height}
        alt={alt}
        priority={priority}
        sizes={fluid ? "(min-width: 1024px) 14rem, 45vw" : `${size}px`}
        className={cn(classes, "object-contain")}
        style={sizing}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={classes}
      style={sizing}
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
    >
      <circle cx="32" cy="32" r="32" className="fill-terracotta-600" />
      <circle cx="32" cy="32" r="27.5" className="fill-navy-900" />
      <circle cx="32" cy="32" r="24" fill="none" className="stroke-gold-400" strokeWidth="0.9" />
      <path
        d="M32 15l4.98 4.98h7.04v7.04L49 32l-4.98 4.98v7.04h-7.04L32 49l-4.98-4.98h-7.04v-7.04L15 32l4.98-4.98v-7.04h7.04Z"
        fill="none"
        className="stroke-gold-400"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="4.2" className="fill-gold-400" />
    </svg>
  );
}
