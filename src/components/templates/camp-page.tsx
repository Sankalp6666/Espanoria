import type { Metadata } from "next";
import { pageDate } from "@/content/page-dates";
import type { Programme } from "@/content/programmes";
import { brand } from "@/content/site";
import { getContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { CardGrid } from "@/components/sections/card-grid";
import { CheckList } from "@/components/sections/check-list";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FactsGrid } from "@/components/sections/facts-grid";
import { FaqList } from "@/components/sections/faq-list";
import { ForStudents } from "@/components/sections/for-students";
import { PageByline } from "@/components/sections/page-byline";
import { PageHero } from "@/components/sections/page-hero";
import { ProgramCards } from "@/components/sections/program-cards";
import { Schedule } from "@/components/sections/schedule";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-config";
import { breadcrumbJsonLd, campOffers, courseJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/structured-data";

export type CampKey = "summerCamp" | "winterCamp";

const programmeIds: Record<CampKey, Programme["id"]> = {
  summerCamp: "summer-camp",
  winterCamp: "winter-camp",
};

export async function campMetadata(locale: Locale, camp: CampKey): Promise<Metadata> {
  const content = (await getContent(locale))[camp];
  return {
    ...pageMetadata({ locale, path: content.path, seo: content.seo }),
    authors: [{ name: brand.founder.name, url: absoluteUrl(localizeHref(locale, "/about")) }],
  };
}

/** Shared layout for the Summer Camp and Winter Camp pages. */
export async function CampPage({ locale, camp }: { locale: Locale; camp: CampKey }) {
  const t = await getContent(locale);
  const content = t[camp];
  const labels = t.ui.camp;
  const why = t.whyEspanoria;
  const breadcrumbs = [
    { name: t.ui.home, path: localizeHref(locale, "/") },
    { name: content.shortName, path: localizeHref(locale, content.path) },
  ];
  const cta = { label: content.cta.primary.label, href: localizeHref(locale, content.cta.primary.href) };
  const reviewedOn = pageDate(content.path);

  return (
    <>
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        lead={content.hero.lead}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={t.ui.breadcrumbLabel}
        meta={
          reviewedOn ? (
            <PageByline
              locale={locale}
              labels={{ ...t.ui.byline, share: t.ui.shareOnWhatsapp, newTab: t.ui.newTab }}
              authorName={t.site.founderName}
              authorRole={t.site.founderRole}
              reviewedOn={reviewedOn}
              pageTitle={`${content.hero.title} | ${brand.displayName}`}
              pageUrl={absoluteUrl(localizeHref(locale, content.path))}
            />
          ) : null
        }
      >
        <p className="w-full">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/70 bg-card px-4 py-1.5 text-sm font-semibold text-heading shadow-card">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {labels.registrationSoon}
          </span>
        </p>
        <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        <ButtonAnchor href="#camp-details" variant="secondary">
          {labels.detailsButton}
        </ButtonAnchor>
      </PageHero>

      <Section labelledBy="overview-title">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 id="overview-title" className="text-3xl font-semibold sm:text-4xl">
              {content.overview.title}
            </h2>
            {content.overview.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg text-ink">
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          <div className="rounded-[1.75rem] border border-line bg-paper-alt p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{content.audience.title}</h3>
            <p className="mt-3 text-ink">
              <RichText text={content.audience.intro} />
            </p>
            <CheckList items={content.audience.points} className="mt-5" />
          </div>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="camp-why-title">
        <Container>
          <SectionHeading id="camp-why-title" eyebrow={why.camp.eyebrow} title={why.camp.title} />
          <CardGrid items={why.camp.items} variant="dark" className="mt-12" />
        </Container>
      </Section>

      <Section id="camp-details" tone="sand" labelledBy="details-title">
        <Container>
          <SectionHeading id="details-title" eyebrow={labels.detailsEyebrow} title={labels.detailsTitle} />
          <div className="mt-10">
            <FactsGrid facts={content.facts} locale={locale} />
          </div>
        </Container>
      </Section>

      <Section labelledBy="activities-title">
        <Container>
          <SectionHeading
            id="activities-title"
            eyebrow={labels.activitiesEyebrow}
            title={content.activities.title}
            intro={content.activities.intro}
          />
          <CardGrid items={content.activities.items} className="mt-12" />
        </Container>
      </Section>

      <Section tone="navy" labelledBy="schedule-title">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="schedule-title"
              eyebrow={labels.scheduleEyebrow}
              title={content.schedule.title}
              intro={content.schedule.intro}
            />
            <div className="mt-10">
              <Schedule slots={content.schedule.slots} />
            </div>
            <p className="mt-8 text-sm text-navy-200">
              <RichText text={content.schedule.note} />
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">{content.outcomes.title}</h2>
            <CheckList items={content.outcomes.items} className="mt-8" />
          </div>
        </Container>
      </Section>

      <ForStudents
        id="camp-students-title"
        eyebrow={why.forStudents.eyebrow}
        title={why.forStudents.camp.title}
        items={why.forStudents.camp.items}
      />

      <Section tone="sand" labelledBy="faq-title">
        <Container size="narrow">
          <SectionHeading id="faq-title" eyebrow={labels.faqEyebrow} title={t.ui.faqTitle} />
          <div className="mt-10">
            <FaqList items={content.faq} locale={locale} linkLabel={t.ui.contactUs} />
          </div>
        </Container>
      </Section>

      <CtaBanner
        id="camp-cta-title"
        eyebrow={content.cta.eyebrow}
        title={content.cta.title}
        text={content.cta.text}
        primary={cta}
        labels={{ whatsapp: t.ui.whatsappUs, newTab: t.ui.newTab }}
        note={t.ui.ctaNote}
        path={content.path}
      />

      <Section labelledBy="more-programmes-title">
        <Container>
          <SectionHeading id="more-programmes-title" eyebrow={labels.moreEyebrow} title={labels.moreTitle} />
          <div className="mt-10">
            <ProgramCards locale={locale} programmes={t.programmes} exclude={programmeIds[camp]} />
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          courseJsonLd({
            locale,
            name: content.hero.title,
            description: content.seo.description,
            path: content.path,
            courseMode: ["onsite", "online"],
            offers: campOffers[camp],
          }),
          faqJsonLd(content.faq),
          breadcrumbJsonLd(breadcrumbs),
          ...(reviewedOn
            ? [webPageJsonLd({ locale, path: content.path, name: content.hero.title, description: content.seo.description, reviewedOn })]
            : []),
        ]}
      />
    </>
  );
}
