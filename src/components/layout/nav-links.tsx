"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LinkContent } from "@/content/types";
import { cn } from "@/lib/cn";

type NavLinksProps = {
  items: readonly LinkContent[];
  /** "bar" for the desktop header, "stack" for the mobile menu. */
  layout: "bar" | "stack";
  onNavigate?: () => void;
};

/** Navigation links that mark the current page for screen readers and sighted users. */
export function NavLinks({ items, layout, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={layout === "bar" ? "flex items-center gap-1" : "flex flex-col gap-1"}>
      {items.map((item) => {
        const isCurrent = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                layout === "bar"
                  ? "rounded-full px-2.5 py-2 text-[0.95rem] font-semibold whitespace-nowrap transition-colors xl:px-4"
                  : "block rounded-xl px-4 py-3 font-serif text-2xl font-semibold",
                isCurrent
                  ? "text-accent underline decoration-gold-500 decoration-2 underline-offset-8"
                  : "text-heading hover:text-accent",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
