import Link from "next/link";
import { upcomingChannels, type UpcomingChannel } from "@/content/coming-soon";
import { contact, independenceNote, primaryNav, privacyLink, site } from "@/content/site";
import { Container } from "@/components/ui/container";
import {
  IconBook,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconWhatsApp,
  IconYouTube,
} from "@/components/ui/icons";
import { Logo } from "@/components/brand/logo";
import { Wordmark } from "@/components/brand/wordmark";

const channelIcons: Record<UpcomingChannel["id"], typeof IconBook> = {
  books: IconBook,
  youtube: IconYouTube,
  instagram: IconInstagram,
};

const linkClass =
  "inline-flex items-center gap-3 rounded-sm text-navy-200 transition-colors hover:text-cream-50";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark bg-navy-950 bg-azulejo pb-28 text-[0.97rem]">
      <Container className="grid gap-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr] lg:gap-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Logo size={52} />
            <Wordmark />
            <span className="sr-only">, home page</span>
          </Link>
          <p className="mt-5 max-w-xs font-serif text-lg text-cream-50 italic">{site.tagline}</p>
          <p className="mt-3 max-w-xs text-navy-200">
            Spanish summer camps, winter camps and live online classes for school students.
          </p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="font-sans text-sm font-semibold tracking-[0.16em] uppercase">
            Explore
          </h2>
          <ul className="mt-5 grid gap-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.16em] uppercase">Contact</h2>
          <ul className="mt-5 grid gap-3">
            <li>
              <a href={`mailto:${contact.email}`} className={linkClass}>
                <IconMail className="size-5 shrink-0 text-gold-400" />
                <span className="break-all">{contact.email}</span>
              </a>
            </li>
            <li>
              <a href={contact.phone.href} className={linkClass}>
                <IconPhone className="size-5 shrink-0 text-gold-400" />
                {contact.phone.display}
              </a>
            </li>
            <li>
              <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <IconWhatsApp className="size-5 shrink-0 text-gold-400" />
                WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={contact.linkedin.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <IconLinkedIn className="size-5 shrink-0 text-gold-400" />
                LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.16em] uppercase">
            <span lang="es">Próximamente</span>
            <span className="mt-1 block text-xs font-normal tracking-[0.12em] text-navy-200 normal-case">
              Coming soon
            </span>
          </h2>
          <ul className="mt-5 grid gap-3">
            {upcomingChannels.map((channel) => {
              const Icon = channelIcons[channel.id];
              const label = (
                <>
                  <Icon className="size-5 shrink-0 text-gold-400" />
                  {channel.name}
                </>
              );
              return (
                <li key={channel.id}>
                  {channel.status === "live" && channel.href ? (
                    <a href={channel.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {label}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="inline-flex flex-wrap items-center gap-3 text-navy-200">
                      {label}
                      <span className="rounded-full border border-gold-400/50 px-2 py-0.5 text-xs font-semibold tracking-wide text-gold-300">
                        Coming soon
                      </span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>

      <Container className="mt-14 border-t border-white/10 pt-8">
        <p className="max-w-4xl text-sm text-navy-200">{independenceNote}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy-200">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <Link href={privacyLink.href} className="underline decoration-gold-400/60 underline-offset-4 hover:text-cream-50">
            {privacyLink.label}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
