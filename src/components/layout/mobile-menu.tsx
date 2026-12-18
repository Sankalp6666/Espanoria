"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { Locale } from "@/i18n/locales";
import { contact } from "@/content/site";
import type { LinkContent } from "@/content/types";
import { whatsappEnquiryHref } from "@/lib/enquiry";
import { buttonClasses } from "@/components/ui/button-link";
import { IconClose, IconMail, IconMenu, IconPhone, IconWhatsApp } from "@/components/ui/icons";
import { Wordmark } from "@/components/brand/wordmark";
import { LanguageList } from "./language-list";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

const DESKTOP_QUERY = "(min-width: 64rem)";

type MobileMenuProps = {
  locale: Locale;
  items: readonly LinkContent[];
  enquire: LinkContent;
  labels: {
    open: string;
    close: string;
    menu: string;
    mainNav: string;
    whatsapp: string;
    newTab: string;
    language: string;
    darkMode: string;
  };
};

/**
 * Full-screen menu for phones and tablets, built on the native <dialog>
 * element: it traps focus, closes with Escape and restores focus afterwards.
 */
export function MobileMenu({ locale, items, enquire, labels }: MobileMenuProps) {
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

  const roundButton =
    "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-heading/15 bg-card/70 text-heading transition-colors hover:border-heading/40";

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
        className={`${roundButton} lg:hidden`}
      >
        <IconMenu className="size-6" />
        <span className="sr-only">{labels.open}</span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label={labels.menu}
        onClose={() => setIsOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper p-0 text-ink backdrop:bg-navy-950/40"
      >
        <div className="flex min-h-full flex-col px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6">
          <div className="flex h-14 items-center justify-between gap-3">
            <Wordmark />
            <div className="flex items-center gap-2">
              <ThemeToggle label={labels.darkMode} />
              <button type="button" onClick={close} className={roundButton}>
                <IconClose className="size-6" />
                <span className="sr-only">{labels.close}</span>
              </button>
            </div>
          </div>

          <nav aria-label={labels.mainNav} className="mt-6">
            <NavLinks items={items} layout="stack" onNavigate={close} />
          </nav>

          <div className="mt-8 border-t border-line pt-8">
            <Link href={enquire.href} onClick={close} className={buttonClasses("primary", "md", "w-full")}>
              {enquire.label}
            </Link>
            <ul className="mt-6 grid gap-3 text-[0.98rem]">
              <li>
                <a
                  href={whatsappEnquiryHref(pathname)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-semibold text-heading"
                >
                  <IconWhatsApp className="size-5 text-whatsapp dark:text-[#25d366]" />
                  {labels.whatsapp}
                  <span className="sr-only"> {labels.newTab}</span>
                </a>
              </li>
              <li>
                <a href={contact.phone.href} className="inline-flex items-center gap-3 font-semibold text-heading">
                  <IconPhone className="size-5 text-accent" />
                  <span dir="ltr">{contact.phone.display}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 font-semibold text-heading">
                  <IconMail className="size-5 text-accent" />
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <nav aria-labelledby="mobile-menu-languages" className="mt-8 border-t border-line pt-8">
            <h2 id="mobile-menu-languages" className="font-sans text-sm font-semibold tracking-[0.14em] text-ink-muted uppercase">
              {labels.language}
            </h2>
            <LanguageList
              locale={locale}
              className="mt-3 grid grid-cols-2 gap-1 xs:grid-cols-3"
              linkClassName="block rounded-lg px-3 py-2 text-heading hover:bg-paper-alt"
            />
          </nav>
        </div>
      </dialog>
    </>
  );
}
