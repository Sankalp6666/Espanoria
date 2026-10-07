import { lastUpdated, privacyHero, privacyPath, privacySections, privacySeo } from "@/content/privacy";
import { contact } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: privacySeo.title,
  description: privacySeo.description,
  keywords: privacySeo.keywords,
  path: privacyPath,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow={privacyHero.eyebrow}
        title={privacyHero.title}
        lead={privacyHero.lead}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: privacyPath },
        ]}
      />
      <Section>
        <Container size="narrow">
          <p className="text-sm text-ink-muted">Last updated: {lastUpdated}</p>
          {privacySections.map((section) => (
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
            <h2 className="text-2xl font-semibold">Contact</h2>
            <p className="mt-3 text-ink">
              Questions about your data? Email{" "}
              <a href={`mailto:${contact.email}`} className="font-semibold text-terracotta-700 underline underline-offset-4">
                {contact.email}
              </a>{" "}
              or call{" "}
              <a href={contact.phone.href} className="font-semibold text-terracotta-700 underline underline-offset-4">
                {contact.phone.display}
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
