import type { ReactNode } from "react";
import { contactHero, contactPath, contactSeo, directContact, formIntro, nextSteps } from "@/content/contact";
import { contact } from "@/content/site";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { CheckList } from "@/components/sections/check-list";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { IconLinkedIn, IconMail, IconPhone, IconWhatsApp } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { isInterestValue } from "@/lib/enquiry-schema";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: contactSeo.title,
  description: contactSeo.description,
  keywords: contactSeo.keywords,
  path: contactPath,
});

const breadcrumbs = [
  { name: "Home", path: "/" as const },
  { name: "Contact", path: contactPath },
];

type ContactMethodProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  newTab?: boolean;
};

function ContactMethod({ icon, label, value, href, newTab = false }: ContactMethodProps) {
  return (
    <li>
      <a
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-4 rounded-2xl border border-cream-200 bg-white p-4 shadow-card transition-colors hover:border-gold-500"
      >
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-400">
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold tracking-[0.12em] text-terracotta-700 uppercase">{label}</span>
          <span className="block font-semibold break-words text-navy-900 group-hover:underline group-hover:underline-offset-4">
            {value}
          </span>
          {newTab ? <span className="sr-only">(opens in a new tab)</span> : null}
        </span>
      </a>
    </li>
  );
}

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { interest } = await searchParams;
  const defaultInterest = isInterestValue(interest) ? interest : undefined;

  return (
    <>
      <PageHero eyebrow={contactHero.eyebrow} title={contactHero.title} lead={contactHero.lead} breadcrumbs={breadcrumbs} />

      <Section labelledBy="enquiry-title">
        <Container className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div className="rounded-[1.75rem] border border-cream-200 bg-white p-5 shadow-card xs:p-6 sm:p-10">
            <h2 id="enquiry-title" className="text-3xl font-semibold">
              {formIntro.title}
            </h2>
            <p className="mt-2 mb-8 text-ink-muted">{formIntro.text}</p>
            <EnquiryForm defaultInterest={defaultInterest} />
          </div>

          <aside aria-labelledby="direct-contact-title" className="flex flex-col gap-10">
            <div>
              <h2 id="direct-contact-title" className="text-2xl font-semibold">
                {directContact.title}
              </h2>
              <ul className="mt-5 grid gap-3">
                <ContactMethod
                  icon={<IconMail className="size-6" />}
                  label={directContact.emailLabel}
                  value={contact.email}
                  href={`mailto:${contact.email}`}
                />
                <ContactMethod
                  icon={<IconPhone className="size-6" />}
                  label={directContact.phoneLabel}
                  value={contact.phone.display}
                  href={contact.phone.href}
                />
                <ContactMethod
                  icon={<IconWhatsApp className="size-6" />}
                  label={directContact.whatsappLabel}
                  value={directContact.whatsappText}
                  href={contact.whatsapp.href}
                  newTab
                />
                <ContactMethod
                  icon={<IconLinkedIn className="size-6" />}
                  label={directContact.linkedinLabel}
                  value={directContact.linkedinText}
                  href={contact.linkedin.href}
                  newTab
                />
              </ul>
            </div>

            <div className="rounded-[1.75rem] bg-cream-100 p-6">
              <h2 className="text-2xl font-semibold">{nextSteps.title}</h2>
              <CheckList items={nextSteps.items} className="mt-5" />
            </div>
          </aside>
        </Container>
      </Section>

      <JsonLd data={[breadcrumbJsonLd(breadcrumbs)]} />
    </>
  );
}
