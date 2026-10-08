import type { Metadata } from "next";
import { getContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { CardGrid } from "@/components/sections/card-grid";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FactsGrid } from "@/components/sections/facts-grid";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { ProgramCards } from "@/components/sections/program-cards";
import { Steps } from "@/components/sections/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd } from "@/lib/structured-data";

export async function onlineClassesMetadata(locale: Locale): Promise<Metadata> {
  const { onlineClasses } = await getContent(locale);
  return pageMetadata({ locale, path: onlineClasses.path, seo: onlineClasses.seo });
}

export async function OnlineClassesPage({ locale }: { locale: Locale }) {
  const t = await getContent(locale);
  const page = t.onlineClasses;
  const breadcrumbs = [
    { name: t.ui.home, path: localizeHref(locale, "/") },
    { name: page.labels.breadcrumb, path: localizeHref(locale, page.path) },
  ];
  const cta = { label: page.cta.primary.label, href: localizeHref(locale, page.cta.primary.href) };

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={t.ui.breadcrumbLabel}
      >
        <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        <ButtonAnchor href="#timings-and-fees" variant="secondary">
          {page.hero.detailsButton}
        </ButtonAnchor>
      </PageHero>

      <Section labelledBy="online-overview-title">
        <Container size="narrow">
          <h2 id="online-overview-title" className="text-3xl font-semibold sm:text-4xl">
            {page.overview.title}
          </h2>
          {page.overview.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg text-ink">
              <RichText text={paragraph} />
            </p>
          ))}
        </Container>
      </Section>

      <Section tone="sand" labelledBy="levels-title">
        <Container>
          <SectionHeading id="levels-title" eyebrow={page.labels.levelsEyebrow} title={page.levels.title} intro={page.levels.intro} />
          <CardGrid items={page.levels.items} columns={4} className="mt-12" />
        </Container>
      </Section>

      <Section labelledBy="curricula-title">
        <Container>
          <SectionHeading
            id="curricula-title"
            eyebrow={page.labels.curriculaEyebrow}
            title={page.curricula.title}
            intro={page.curricula.intro}
          />
          <CardGrid items={page.curricula.items} className="mt-12" />
          <p className="mt-8 max-w-3xl text-ink-muted">
            <RichText text={page.curricula.otherNote} />
          </p>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="formats-title">
        <Container>
          <SectionHeading id="formats-title" eyebrow={page.labels.formatsEyebrow} title={page.formats.title} />
          <CardGrid items={page.formats.items} columns={2} variant="dark" className="mt-12" />
        </Container>
      </Section>

      <Section id="timings-and-fees" tone="sand" labelledBy="practicalities-title">
        <Container>
          <SectionHeading
            id="practicalities-title"
            eyebrow={page.labels.practicalitiesEyebrow}
            title={page.practicalities.title}
          />
          <div className="mt-10">
            <FactsGrid facts={page.practicalities.facts} />
          </div>
        </Container>
      </Section>

      <Section labelledBy="how-title">
        <Container>
          <SectionHeading id="how-title" eyebrow={page.labels.howEyebrow} title={page.howItWorks.title} />
          <div className="mt-12">
            <Steps steps={page.howItWorks.steps} />
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="online-faq-title">
        <Container size="narrow">
          <SectionHeading id="online-faq-title" eyebrow={page.labels.faqEyebrow} title={page.labels.faqTitle} />
          <div className="mt-10">
            <FaqList items={page.faq} />
          </div>
        </Container>
      </Section>

      <CtaBanner
        id="online-cta-title"
        eyebrow={page.cta.eyebrow}
        title={page.cta.title}
        text={page.cta.text}
        primary={cta}
        labels={{ whatsapp: t.ui.whatsappUs, newTab: t.ui.newTab }}
      />

      <Section labelledBy="online-more-title">
        <Container>
          <SectionHeading id="online-more-title" eyebrow={page.labels.moreEyebrow} title={page.labels.moreTitle} />
          <div className="mt-10">
            <ProgramCards locale={locale} programmes={t.programmes} exclude="online-classes" />
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          courseJsonLd({
            locale,
            name: page.hero.title,
            description: page.seo.description,
            path: page.path,
            courseMode: "online",
          }),
          faqJsonLd(page.faq),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
    </>
  );
}
