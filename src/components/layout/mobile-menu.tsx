"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { contact, enquireLink } from "@/content/site";
import type { LinkContent } from "@/content/types";
import { buttonClasses } from "@/components/ui/button-link";
import { IconClose, IconMail, IconMenu, IconPhone, IconWhatsApp } from "@/components/ui/icons";
import { Wordmark } from "@/components/brand/wordmark";
import { NavLinks } from "./nav-links";

const DESKTOP_QUERY = "(min-width: 64rem)";

/**
 * Full-screen menu for phones and tablets, built on the native <dialog>
 * element: it traps focus, closes with Escape and restores focus afterwards.
 */
export function MobileMenu({ items }: { items: readonly LinkContent[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const close = () => dialogRef.current?.close();

  // Close after navigating to another page.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  // Close if the window grows to desktop width while the menu is open.
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close();
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          dialogRef.current?.showModal();
          setIsOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        className="inline-flex size-11 items-center justify-center rounded-full border border-navy-900/15 bg-white/70 text-navy-900 transition-colors hover:border-navy-900/40 lg:hidden"
      >
        <IconMenu className="size-6" />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setIsOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-cream-50 p-0 text-ink backdrop:bg-navy-950/40"
      >
        <div className="flex min-h-full flex-col px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6">
          <div className="flex h-14 items-center justify-between">
            <Wordmark />
            <button
              type="button"
              onClick={close}
              className="inline-flex size-11 items-center justify-center rounded-full border border-navy-900/15 bg-white/70 text-navy-900"
            >
              <IconClose className="size-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Main" className="mt-6">
            <NavLinks items={items} layout="stack" onNavigate={close} />
          </nav>

          <div className="mt-8 border-t border-cream-200 pt-8">
            <Link href={enquireLink.href} onClick={close} className={buttonClasses("primary", "md", "w-full")}>
              {enquireLink.label}
            </Link>
            <ul className="mt-6 grid gap-3 text-[0.98rem]">
              <li>
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-semibold text-navy-900"
                >
                  <IconWhatsApp className="size-5 text-whatsapp" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={contact.phone.href} className="inline-flex items-center gap-3 font-semibold text-navy-900">
                  <IconPhone className="size-5 text-terracotta-700" />
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 font-semibold text-navy-900">
                  <IconMail className="size-5 text-terracotta-700" />
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
