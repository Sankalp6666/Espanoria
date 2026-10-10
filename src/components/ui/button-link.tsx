import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "gold" | "outline-light" | "whatsapp";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-center font-sans font-semibold leading-tight";

// Gradients, glass and hover motion live in globals.css (.btn-*).
const variants: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  gold: "btn-gold",
  "outline-light": "btn-outline-light",
  whatsapp:
    "bg-whatsapp text-white shadow-card transition-[filter] duration-200 hover:brightness-110 motion-reduce:transition-none",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-6 py-3 text-base",
  sm: "min-h-11 px-5 py-2.5 text-[0.95rem]",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** A link to a page on this site, styled as a button. */
export function ButtonLink({
  href,
  children,
  variant,
  size,
  className,
}: CommonProps & { href: Route }) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}

/** A link to an outside address (WhatsApp, phone, email), styled as a button. */
export function ButtonAnchor({
  href,
  children,
  variant,
  size,
  className,
  newTab = false,
}: CommonProps & { href: string; newTab?: boolean }) {
  return (
    <a
      href={href}
      className={buttonClasses(variant, size, className)}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
