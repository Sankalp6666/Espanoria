import type { Metadata } from "next";
import type { ReactNode } from "react";
import { contact } from "@/content/site";
import { getContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { CheckList } from "@/components/sections/check-list";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { IconLinkedIn, IconMail, IconPhone, IconWhatsApp } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { whatsappEnquiryHref } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export async function contactMetadata(locale: Locale): Promise<Metadata> {
  const { contactPage } = await getContent(locale);
  return pageMetadata({ locale, path: contactPage.path, seo: contactPage.seo });
}

type ContactMethodProps = {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  href: string;
  /** Screen-reader note for links that open in a new tab. */
  newTab?: string;
};

function ContactMethod({ icon, label, value, href, newTab }: ContactMethodProps) {
  return (
    <li>
      <a
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-4 rounded-2xl border border-line bg-card p-4 shadow-card transition-colors hover:border-gold-500"
      >
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-400">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold tracking-[0.12em] text-accent uppercase">{label}</span>
          <span className="block font-semibold break-words text-heading group-hover:underline group-hover:underline-offset-4">
            {value}
          </span>
          {newTab ? <span className="sr-only">{newTab}</span> : null}
        </span>
      </a>
    </li>
  );
}

export async function ContactPage({ locale }: { locale: Locale }) {
  const t = await getContent(locale);
  const page = t.contactPage;
  const breadcrumbs = [
    { name: t.ui.home, path: localizeHref(locale, "/") },
    { name: page.labels.breadcrumb, path: localizeHref(locale, page.path) },
  ];

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={t.ui.breadcrumbLabel}
      />

      <Section labelledBy="direct-contact-title">
        <Container className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div className="min-w-0">
            <h2 id="direct-contact-title" className="text-3xl font-semibold sm:text-4xl">
              {page.directContact.title}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              <ContactMethod
                icon={<IconMail className="size-6" />}
                label={page.directContact.emailLabel}
                value={contact.email}
                href={`mailto:${contact.email}`}
              />
              <ContactMethod
                icon={<IconPhone className="size-6" />}
                label={page.directContact.phoneLabel}
                value={<span dir="ltr">{contact.phone.display}</span>}
                href={contact.phone.href}
              />
              <ContactMethod
                icon={<IconWhatsApp className="size-6" />}
                label={page.directContact.whatsappLabel}
                value={page.directContact.whatsappText}
                href={whatsappEnquiryHref()}
                newTab={t.ui.newTab}
              />
              <ContactMethod
                icon={<IconLinkedIn className="size-6" />}
                label={page.directContact.linkedinLabel}
                value={page.directContact.linkedinText}
                href={contact.linkedin.href}
                newTab={t.ui.newTab}
              />
            </ul>

            <h2 className="mt-14 text-2xl font-semibold">{page.nextSteps.title}</h2>
            <CheckList items={page.nextSteps.items} className="mt-5" />
          </div>

          <aside
            aria-labelledby="why-us-title"
            className="h-fit rounded-[1.75rem] border border-line bg-paper-alt p-6 sm:p-8 lg:sticky lg:top-28"
          >
            <h2 id="why-us-title" className="text-2xl font-semibold">
              {page.whyUs.title}
            </h2>
            <CheckList items={page.whyUs.items} className="mt-5" />
          </aside>
        </Container>
      </Section>

      <JsonLd data={[breadcrumbJsonLd(breadcrumbs)]} />
    </>
  );
}
