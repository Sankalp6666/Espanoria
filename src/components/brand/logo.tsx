import Image from "next/image";
import { brand } from "@/content/site";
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

/** The ESPAÑORIA logo (the file is set in src/content/site.ts). */
export function Logo({ size, fluid = false, className, priority = false, alt = "" }: LogoProps) {
  return (
    <Image
      src={brand.logo.src}
      width={brand.logo.width}
      height={brand.logo.height}
      alt={alt}
      priority={priority}
      sizes={fluid ? "(min-width: 1024px) 14rem, 45vw" : `${size}px`}
      className={cn("shrink-0 rounded-full object-contain", fluid && "h-auto w-full", className)}
      style={fluid ? undefined : { width: size, height: size }}
    />
  );
}
