import {
  curriculaSupported,
  formats,
  howItWorks,
  levels,
  onlineClassesPath,
  onlineCta,
  onlineFaq,
  onlineHero,
  onlineOverview,
  onlineSeo,
  practicalities,
} from "@/content/online-classes";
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

export const metadata = pageMetadata({
  title: onlineSeo.title,
  description: onlineSeo.description,
  keywords: onlineSeo.keywords,
  path: onlineClassesPath,
});

const breadcrumbs = [
  { name: "Home", path: "/" as const },
  { name: "Online Classes", path: onlineClassesPath },
];

export default function OnlineClassesPage() {
  return (
    <>
      <PageHero
        eyebrow={onlineHero.eyebrow}
        title={onlineHero.title}
        lead={onlineHero.lead}
        breadcrumbs={breadcrumbs}
      >
        <ButtonLink href={onlineCta.primary.href}>{onlineCta.primary.label}</ButtonLink>
        <ButtonAnchor href="#timings-and-fees" variant="secondary">
          Timings &amp; fees
        </ButtonAnchor>
      </PageHero>

      <Section labelledBy="online-overview-title">
        <Container size="narrow">
          <h2 id="online-overview-title" className="text-3xl font-semibold sm:text-4xl">
            {onlineOverview.title}
          </h2>
          {onlineOverview.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg text-ink">
              <RichText text={paragraph} />
            </p>
          ))}
        </Container>
      </Section>

      <Section tone="sand" labelledBy="levels-title">
        <Container>
          <SectionHeading id="levels-title" eyebrow="_Niveles_" title={levels.title} intro={levels.intro} />
          <CardGrid items={levels.items} columns={4} className="mt-12" />
        </Container>
      </Section>

      <Section labelledBy="curricula-title">
        <Container>
          <SectionHeading
            id="curricula-title"
            eyebrow="_Currículos_"
            title={curriculaSupported.title}
            intro={curriculaSupported.intro}
          />
          <CardGrid items={curriculaSupported.items} className="mt-12" />
          <p className="mt-8 max-w-3xl text-ink-muted">
            <RichText text={curriculaSupported.otherNote} />
          </p>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="formats-title">
        <Container>
          <SectionHeading id="formats-title" eyebrow="_Formatos_" title={formats.title} />
          <CardGrid items={formats.items} columns={2} variant="dark" className="mt-12" />
        </Container>
      </Section>

      <Section id="timings-and-fees" tone="sand" labelledBy="practicalities-title">
        <Container>
          <SectionHeading id="practicalities-title" eyebrow="_Horarios y precios_" title={practicalities.title} />
          <div className="mt-10">
            <FactsGrid facts={practicalities.facts} />
          </div>
        </Container>
      </Section>

      <Section labelledBy="how-title">
        <Container>
          <SectionHeading id="how-title" eyebrow="_Cómo empezar_" title={howItWorks.title} />
          <div className="mt-12">
            <Steps steps={howItWorks.steps} />
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="online-faq-title">
        <Container size="narrow">
          <SectionHeading id="online-faq-title" eyebrow="_Preguntas frecuentes_" title="Frequently asked questions" />
          <div className="mt-10">
            <FaqList items={onlineFaq} />
          </div>
        </Container>
      </Section>

      <CtaBanner
        id="online-cta-title"
        eyebrow={onlineCta.eyebrow}
        title={onlineCta.title}
        text={onlineCta.text}
        primary={onlineCta.primary}
      />

      <Section labelledBy="online-more-title">
        <Container>
          <SectionHeading id="online-more-title" eyebrow="_Más opciones_" title="Holiday camps" />
          <div className="mt-10">
            <ProgramCards exclude="online-classes" />
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          courseJsonLd({
            name: onlineHero.title,
            description: onlineSeo.description,
            path: onlineClassesPath,
            courseMode: "online",
          }),
          faqJsonLd(onlineFaq),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
    </>
  );
}
