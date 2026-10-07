import type { Metadata } from "next";
import { contact } from "@/content/site";
import { getContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { fillTemplate } from "@/components/ui/fill-template";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export async function privacyMetadata(locale: Locale): Promise<Metadata> {
  const { privacy } = await getContent(locale);
  return pageMetadata({ locale, path: privacy.path, seo: privacy.seo });
}

const linkClass = "font-semibold text-accent underline underline-offset-4";

export async function PrivacyPage({ locale }: { locale: Locale }) {
  const t = await getContent(locale);
  const { privacy } = t;

  return (
    <>
      <PageHero
        eyebrow={privacy.hero.eyebrow}
        title={privacy.hero.title}
        lead={privacy.hero.lead}
        breadcrumbs={[
          { name: t.ui.home, path: localizeHref(locale, "/") },
          { name: privacy.labels.breadcrumb, path: localizeHref(locale, privacy.path) },
        ]}
        breadcrumbLabel={t.ui.breadcrumbLabel}
      />
      <Section>
        <Container size="narrow">
          <p className="text-sm text-ink-muted">{fillTemplate(privacy.labels.lastUpdated, { date: privacy.lastUpdated })}</p>
          {privacy.sections.map((section) => (
            <div key={section.title} className="mt-10">
              <h2 className="text-2xl font-semibold">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-ink">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          ))}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold">{privacy.labels.contactTitle}</h2>
            <p className="mt-3 text-ink">
              {fillTemplate(privacy.labels.contactText, {
                email: (
                  <a href={`mailto:${contact.email}`} className={linkClass}>
                    {contact.email}
                  </a>
                ),
                phone: (
                  <a href={contact.phone.href} className={linkClass} dir="ltr">
                    {contact.phone.display}
                  </a>
                ),
              })}
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
