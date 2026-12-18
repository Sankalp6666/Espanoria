import Link from "next/link";
import type { UpcomingChannel } from "@/content/coming-soon";
import { contact } from "@/content/site";
import { getContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { whatsappEnquiryHref } from "@/lib/enquiry";
import { Container } from "@/components/ui/container";
import { fillTemplate } from "@/components/ui/fill-template";
import {
  IconBook,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconWhatsApp,
  IconYouTube,
} from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { Logo } from "@/components/brand/logo";
import { Wordmark } from "@/components/brand/wordmark";
import { LanguageList } from "./language-list";

const channelIcons: Record<UpcomingChannel["id"], typeof IconBook> = {
  books: IconBook,
  youtube: IconYouTube,
  instagram: IconInstagram,
};

const linkClass =
  "inline-flex items-center gap-3 rounded-sm text-navy-200 transition-colors hover:text-cream-50";

const headingClass = "font-sans text-sm font-semibold tracking-[0.16em] uppercase";

export async function Footer({ locale }: { locale: Locale }) {
  const { site, navigation, ui, comingSoon, landingPages } = await getContent(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark bg-night-deep hairline hairline-top pb-28 text-[0.97rem]">
      <Container className="grid gap-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr] lg:gap-10">
        <div>
          <Link href={localizeHref(locale, "/")} className="inline-flex items-center gap-3">
            <Logo size={52} />
            <Wordmark />
            <span className="sr-only">{ui.homeLinkSuffix}</span>
          </Link>
          <p className="mt-5 max-w-xs font-serif text-lg text-cream-50 italic">
            <RichText text={site.tagline} />
          </p>
          <p className="mt-3 max-w-xs text-navy-200">{ui.footer.blurb}</p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className={headingClass}>
            {ui.footer.explore}
          </h2>
          <ul className="mt-5 grid gap-3">
            {navigation.primary.map((item) => (
              <li key={item.href}>
                <Link href={localizeHref(locale, item.href)} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            {Object.values(landingPages).map((page) => (
              <li key={page.path}>
                <Link href={localizeHref(locale, page.path)} className={linkClass}>
                  {page.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>{ui.footer.contact}</h2>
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
                <span dir="ltr">{contact.phone.display}</span>
              </a>
            </li>
            <li>
              <a href={whatsappEnquiryHref()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <IconWhatsApp className="size-5 shrink-0 text-gold-400" />
                WhatsApp
                <span className="sr-only">{ui.newTab}</span>
              </a>
            </li>
            <li>
              <a href={contact.linkedin.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <IconLinkedIn className="size-5 shrink-0 text-gold-400" />
                LinkedIn
                <span className="sr-only">{ui.newTab}</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>
            <span lang="es">Próximamente</span>
            <span className="mt-1 block text-xs font-normal tracking-[0.12em] text-navy-200 normal-case">
              {ui.footer.comingSoon}
            </span>
          </h2>
          <ul className="mt-5 grid gap-3">
            {comingSoon.channels.map((channel) => {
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
                      <span className="sr-only">{ui.newTab}</span>
                    </a>
                  ) : (
                    <span className="inline-flex flex-wrap items-center gap-3 text-navy-200">
                      {label}
                      <span className="rounded-full border border-gold-400/50 px-2 py-0.5 text-xs font-semibold tracking-wide text-gold-300">
                        {comingSoon.badge}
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
        <nav aria-labelledby="footer-languages">
          <h2 id="footer-languages" className={headingClass}>
            {ui.footer.languages}
          </h2>
          <LanguageList
            locale={locale}
            className="mt-4 flex flex-wrap gap-x-5 gap-y-2"
            linkClassName="inline-block rounded-sm py-1 text-navy-200 transition-colors hover:text-cream-50"
          />
        </nav>
      </Container>

      <Container className="mt-10 border-t border-white/10 pt-8">
        <p className="max-w-4xl text-sm text-navy-200">{site.independenceNote}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy-200">
          <p>{fillTemplate(ui.footer.copyright, { year: String(year) })}</p>
          <Link
            href={localizeHref(locale, navigation.privacy.href)}
            className="underline decoration-gold-400/60 underline-offset-4 hover:text-cream-50"
          >
            {navigation.privacy.label}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
