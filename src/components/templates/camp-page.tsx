import type { Programme } from "@/content/programmes";
import type { CampPageContent } from "@/content/types";
import { CardGrid } from "@/components/sections/card-grid";
import { CheckList } from "@/components/sections/check-list";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FactsGrid } from "@/components/sections/facts-grid";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { ProgramCards } from "@/components/sections/program-cards";
import { Schedule } from "@/components/sections/schedule";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd } from "@/lib/structured-data";

type CampPageProps = {
  content: CampPageContent;
  programmeId: Programme["id"];
};

/** Shared layout for the Summer Camp and Winter Camp pages. */
export function CampPage({ content, programmeId }: CampPageProps) {
  const breadcrumbs = [
    { name: "Home", path: "/" as const },
    { name: content.shortName, path: content.path },
  ];

  return (
    <>
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        lead={content.hero.lead}
        breadcrumbs={breadcrumbs}
      >
        <ButtonLink href={content.cta.primary.href}>{content.cta.primary.label}</ButtonLink>
        <ButtonAnchor href="#camp-details" variant="secondary">
          Dates, timings &amp; fees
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
          <div className="rounded-[1.75rem] border border-cream-200 bg-cream-100 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{content.audience.title}</h3>
            <p className="mt-3 text-ink">
              <RichText text={content.audience.intro} />
            </p>
            <CheckList items={content.audience.points} className="mt-5" />
          </div>
        </Container>
      </Section>

      <Section id="camp-details" tone="sand" labelledBy="details-title">
        <Container>
          <SectionHeading id="details-title" eyebrow="_De un vistazo_ · At a glance" title="Camp details" />
          <div className="mt-10">
            <FactsGrid facts={content.facts} />
          </div>
        </Container>
      </Section>

      <Section labelledBy="activities-title">
        <Container>
          <SectionHeading
            id="activities-title"
            eyebrow="_Actividades_"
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
              eyebrow="_El día_ · The day"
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

      <Section tone="sand" labelledBy="faq-title">
        <Container size="narrow">
          <SectionHeading id="faq-title" eyebrow="_Preguntas frecuentes_" title="Frequently asked questions" />
          <div className="mt-10">
            <FaqList items={content.faq} />
          </div>
        </Container>
      </Section>

      <CtaBanner
        id="camp-cta-title"
        eyebrow={content.cta.eyebrow}
        title={content.cta.title}
        text={content.cta.text}
        primary={content.cta.primary}
      />

      <Section labelledBy="more-programmes-title">
        <Container>
          <SectionHeading id="more-programmes-title" eyebrow="_Más opciones_" title="Explore our other programmes" />
          <div className="mt-10">
            <ProgramCards exclude={programmeId} />
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          courseJsonLd({
            name: content.hero.title,
            description: content.seo.description,
            path: content.path,
          }),
          faqJsonLd(content.faq),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
    </>
  );
}
