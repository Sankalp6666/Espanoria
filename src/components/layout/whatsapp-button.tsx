"use client";

import { usePathname } from "next/navigation";
import { IconWhatsApp } from "@/components/ui/icons";
import { whatsappEnquiryHref } from "@/lib/enquiry";

type WhatsAppButtonProps = {
  labels: { region: string; chat: string; chatOnWhatsapp: string; newTab: string };
};

/**
 * Floating "Chat with us" button, always within reach. It opens WhatsApp with a
 * ready message that names the page the visitor is on (for example the Winter Camp).
 */
export function WhatsAppButton({ labels }: WhatsAppButtonProps) {
  const href = whatsappEnquiryHref(usePathname());

  return (
    <aside aria-label={labels.region} className="no-print">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed end-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-3.5 py-3 font-semibold text-white shadow-lift ring-2 ring-white/70 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none rtl:end-[max(1rem,env(safe-area-inset-left))] sm:px-5"
      >
        <IconWhatsApp className="size-6" />
        <span className="sr-only sm:hidden">
          {labels.chatOnWhatsapp} {labels.newTab}
        </span>
        <span className="max-sm:hidden">{labels.chat}</span>
        <span className="sr-only max-sm:hidden"> {labels.newTab}</span>
      </a>
    </aside>
  );
}
