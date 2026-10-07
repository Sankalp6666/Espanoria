import {
  curriculumFit,
  finalCta,
  homeSeo,
  nameStory,
  parentQuestions,
  principles,
  programmesSection,
  referencesSection,
  whyLanguages,
  whySpanish,
} from "@/content/home";
import type { ReferenceId } from "@/content/references";
import { Comparison } from "@/components/home/comparison";
import { HomeHero } from "@/components/home/home-hero";
import { NameStory } from "@/components/home/name-story";
import { PatternDemo } from "@/components/home/pattern-demo";
import { ProblemList } from "@/components/home/problem-list";
import { ReferenceList } from "@/components/home/reference-list";
import { StatGrid } from "@/components/home/stat-grid";
import { TeacherTeaser } from "@/components/home/teacher-teaser";
import { CardGrid } from "@/components/sections/card-grid";
import { ComingSoon } from "@/components/sections/coming-soon";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqList } from "@/components/sections/faq-list";
import { ProgramCards } from "@/components/sections/program-cards";
import { SourceLinks } from "@/components/sections/source-links";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { faqJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: homeSeo.title,
  description: homeSeo.description,
  keywords: homeSeo.keywords,
  path: "/",
  absoluteTitle: true,
});

/** Every source cited on this page, in order of first appearance. */
function citedReferences(): ReferenceId[] {
  const ordered: ReferenceId[] = [];
  const add = (ids: readonly ReferenceId[] | undefined) => {
    for (const id of ids ?? []) if (!ordered.includes(id)) ordered.push(id);
  };
  add(nameStory.sources);
  for (const item of principles.items) add(item.sources);
  for (const item of curriculumFit.items) add(item.sources);
  for (const item of whyLanguages.items) add("sources" in item ? item.sources : undefined);
  add(whyLanguages.honestNote.sources);
  for (const stat of whySpanish.stats) add(stat.sources);
  for (const item of whySpanish.items) add(item.sources);
  add(whySpanish.cultureSources);
  add(parentQuestions.sources);
  return ordered;
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <NameStory />

      <Section id="programmes" labelledBy="programmes-title">
        <Container>
          <SectionHeading
            id="programmes-title"
            eyebrow={programmesSection.eyebrow}
            title={programmesSection.title}
            intro={programmesSection.intro}
          />
          <div className="mt-12">
            <ProgramCards />
          </div>
        </Container>
      </Section>

      <ProblemList />
      <Comparison />

      <Section id="research" labelledBy="principles-title">
        <Container>
          <SectionHeading
            id="principles-title"
            eyebrow={principles.eyebrow}
            title={principles.title}
            intro={principles.intro}
          />
          <CardGrid items={principles.items} className="mt-12" />
          <p className="mt-10 max-w-3xl border-l-4 border-gold-400 pl-5 text-ink-muted">
            <RichText text={principles.note} />
          </p>
        </Container>
      </Section>

      <PatternDemo />

      <Section labelledBy="curriculum-title">
        <Container>
          <SectionHeading
            id="curriculum-title"
            eyebrow={curriculumFit.eyebrow}
            title={curriculumFit.title}
            intro={curriculumFit.intro}
          />
          <CardGrid items={curriculumFit.items} className="mt-12" />
          <p className="mt-8 max-w-3xl text-sm text-ink-muted">{curriculumFit.note}</p>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="why-languages-title">
        <Container>
          <SectionHeading
            id="why-languages-title"
            eyebrow={whyLanguages.eyebrow}
            title={whyLanguages.title}
            intro={whyLanguages.intro}
          />
          <CardGrid items={whyLanguages.items} className="mt-12" />
          <details className="mt-8 max-w-3xl rounded-2xl border border-cream-300 bg-cream-50 p-5 sm:p-6">
            <summary className="cursor-pointer font-semibold text-navy-900">{whyLanguages.honestNote.summary}</summary>
            <p className="mt-3 text-ink">{whyLanguages.honestNote.text}</p>
            <SourceLinks ids={whyLanguages.honestNote.sources} className="mt-3" />
          </details>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="why-spanish-title">
        <Container>
          <SectionHeading id="why-spanish-title" eyebrow={whySpanish.eyebrow} title={whySpanish.title} />
          <div className="mt-12">
            <StatGrid stats={whySpanish.stats} />
          </div>
          <CardGrid items={whySpanish.items} variant="dark" className="mt-6" />
          <div className="mt-10 max-w-3xl">
            <p className="font-serif text-xl text-cream-50">
              <RichText text={whySpanish.culture} />
            </p>
            <SourceLinks ids={whySpanish.cultureSources} className="mt-3" />
          </div>
        </Container>
      </Section>

      <TeacherTeaser />

      <Section tone="sand" labelledBy="questions-title">
        <Container size="narrow">
          <SectionHeading id="questions-title" eyebrow={parentQuestions.eyebrow} title={parentQuestions.title} />
          <div className="mt-10">
            <FaqList items={parentQuestions.items} />
          </div>
          <SourceLinks ids={parentQuestions.sources} className="mt-5" />
        </Container>
      </Section>

      <ComingSoon tone="paper" />

      <CtaBanner
        id="final-cta-title"
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        text={finalCta.text}
        primary={{ label: finalCta.primary, href: "/contact" }}
        whatsappLabel={finalCta.whatsapp}
      />

      <ReferenceList ids={citedReferences()} title={referencesSection.title} intro={referencesSection.intro} />

      <JsonLd data={[faqJsonLd(parentQuestions.items)]} />
    </>
  );
}
