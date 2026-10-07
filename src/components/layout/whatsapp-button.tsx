import { contact } from "@/content/site";
import { IconWhatsApp } from "@/components/ui/icons";

/** Floating "Chat with us" button, always within reach. */
export function WhatsAppButton() {
  return (
    <aside aria-label="Quick contact" className="no-print">
      <a
        href={contact.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${contact.whatsapp.label} (opens in a new tab)`}
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-3.5 py-3 font-semibold text-white shadow-lift ring-2 ring-white/70 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none sm:px-5"
      >
        <IconWhatsApp className="size-6" />
        <span className="hidden sm:inline">Chat with us</span>
      </a>
    </aside>
  );
}
