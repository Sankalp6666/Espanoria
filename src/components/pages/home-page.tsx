import type { Metadata } from "next";
import type { ReferenceId } from "@/content/references";
import { getContent, type SiteContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { Comparison } from "@/components/home/comparison";
import { HomeHero } from "@/components/home/home-hero";
import { NameStory } from "@/components/home/name-story";
import { PatternDemo } from "@/components/home/pattern-demo";
import { ProblemList } from "@/components/home/problem-list";
import { ReferenceList } from "@/components/home/reference-list";
import { StatGrid } from "@/components/home/stat-grid";
import { TeacherTeaser } from "@/components/home/teacher-teaser";
import { CardGrid } from "@/components/sections/card-grid";
import { VelocityText } from "@/components/motion/velocity-text";
import { ComingSoon } from "@/components/sections/coming-soon";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqList } from "@/components/sections/faq-list";
import { ProgramCards } from "@/components/sections/program-cards";
import { RelatedPages } from "@/components/sections/related-pages";
import { relatedPageFor } from "@/components/pages/landing-page";
import { SourceLinks } from "@/components/sections/source-links";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { courseListJsonLd, faqJsonLd } from "@/lib/structured-data";

/** The pages for each exam and age group, linked from the home page. */
const examKeys = ["ib", "igcse", "icse", "cbse", "dele", "kids"] as const;
const startKeys = ["gurugram", "tutor", "beginners", "fees"] as const;

export async function homeMetadata(locale: Locale): Promise<Metadata> {
  const { home } = await getContent(locale);
  return pageMetadata({ locale, path: "/", seo: home.seo, absoluteTitle: true });
}

/** Every source cited on the home page, in order of first appearance. */
function citedReferences(home: SiteContent["home"]): ReferenceId[] {
  const ordered: ReferenceId[] = [];
  const add = (ids: readonly ReferenceId[] | undefined) => {
    for (const id of ids ?? []) if (!ordered.includes(id)) ordered.push(id);
  };
  add(home.nameStory.sources);
  for (const item of home.principles.items) add(item.sources);
  for (const item of home.curriculumFit.items) add(item.sources);
  for (const item of home.whyLanguages.items) add("sources" in item ? item.sources : undefined);
  add(home.whyLanguages.honestNote.sources);
  for (const stat of home.whySpanish.stats) add(stat.sources);
  for (const item of home.whySpanish.items) add(item.sources);
  add(home.whySpanish.cultureSources);
  add(home.parentQuestions.sources);
  return ordered;
}

export async function HomePage({ locale }: { locale: Locale }) {
  const t = await getContent(locale);
  const { home, ui, whyEspanoria } = t;
  const sourceLabels = { source: ui.source, sources: ui.sourceList };
  const contactHref = localizeHref(locale, "/contact");

  return (
    <>
      <HomeHero hero={home.hero} tagline={t.site.tagline} logoAlt={ui.logoAlt} enquireHref={contactHref} />
      <NameStory content={home.nameStory} sourceLabels={sourceLabels} />

      <Section id="programmes" labelledBy="programmes-title">
        <Container>
          <SectionHeading
            id="programmes-title"
            eyebrow={home.programmesSection.eyebrow}
            title={home.programmesSection.title}
            intro={home.programmesSection.intro}
          />
          <div className="mt-12">
            <ProgramCards locale={locale} programmes={t.programmes} />
          </div>

          <div className="mt-20">
            <SectionHeading
              id="exams-title"
              eyebrow={home.examsSection.eyebrow}
              title={home.examsSection.title}
              intro={home.examsSection.intro}
            />
            <div className="mt-10">
              <RelatedPages
                locale={locale}
                pages={examKeys.map((key) => relatedPageFor(t, key))}
                linkLabel={ui.related.linkLabel}
              />
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading
              id="start-title"
              eyebrow={home.startSection.eyebrow}
              title={home.startSection.title}
              intro={home.startSection.intro}
            />
            <div className="mt-10">
              <RelatedPages
                locale={locale}
                pages={startKeys.map((key) => relatedPageFor(t, key))}
                linkLabel={ui.related.linkLabel}
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="families-title">
        <Container>
          <SectionHeading
            id="families-title"
            eyebrow={whyEspanoria.families.eyebrow}
            title={whyEspanoria.families.title}
            intro={whyEspanoria.families.intro}
          />
          <CardGrid items={whyEspanoria.families.items} className="mt-12" />
        </Container>
      </Section>

      <div aria-hidden="true" className="overflow-hidden bg-paper py-6 sm:py-10">
        <VelocityText text="¡Hola! · Español · Memoria · Aprender · Hablar · Recordar · ¡Vamos! ·" />
      </div>

      <ProblemList content={home.problems} />
      <Comparison content={home.comparison} />

      <Section id="research" labelledBy="principles-title">
        <Container>
          <SectionHeading
            id="principles-title"
            eyebrow={home.principles.eyebrow}
            title={home.principles.title}
            intro={home.principles.intro}
          />
          <CardGrid items={home.principles.items} sourceLabels={sourceLabels} className="mt-12" />
          <p className="mt-10 max-w-3xl border-s-4 border-gold-400 ps-5 text-ink-muted">
            <RichText text={home.principles.note} />
          </p>
        </Container>
      </Section>

      <PatternDemo content={home.patternDemo} />

      <Section labelledBy="curriculum-title">
        <Container>
          <SectionHeading
            id="curriculum-title"
            eyebrow={home.curriculumFit.eyebrow}
            title={home.curriculumFit.title}
            intro={home.curriculumFit.intro}
          />
          <CardGrid items={home.curriculumFit.items} sourceLabels={sourceLabels} className="mt-12" />
          <p className="mt-8 max-w-3xl text-sm text-ink-muted">{home.curriculumFit.note}</p>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="why-languages-title">
        <Container>
          <SectionHeading
            id="why-languages-title"
            eyebrow={home.whyLanguages.eyebrow}
            title={home.whyLanguages.title}
            intro={home.whyLanguages.intro}
          />
          <CardGrid items={home.whyLanguages.items} sourceLabels={sourceLabels} className="mt-12" />
          <details className="mt-8 max-w-3xl rounded-2xl border border-line-strong bg-paper p-5 sm:p-6">
            <summary className="cursor-pointer font-semibold text-heading">{home.whyLanguages.honestNote.summary}</summary>
            <p className="mt-3 text-ink">{home.whyLanguages.honestNote.text}</p>
            <SourceLinks ids={home.whyLanguages.honestNote.sources} labels={sourceLabels} className="mt-3" />
          </details>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="why-spanish-title">
        <Container>
          <SectionHeading id="why-spanish-title" eyebrow={home.whySpanish.eyebrow} title={home.whySpanish.title} />
          <div className="mt-12">
            <StatGrid stats={home.whySpanish.stats} sourceLabels={sourceLabels} />
          </div>
          <CardGrid items={home.whySpanish.items} variant="dark" sourceLabels={sourceLabels} className="mt-6" />
          <div className="mt-10 max-w-3xl">
            <p className="font-serif text-xl text-cream-50">
              <RichText text={home.whySpanish.culture} />
            </p>
            <SourceLinks ids={home.whySpanish.cultureSources} labels={sourceLabels} className="mt-3" />
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="different-title">
        <Container>
          <SectionHeading
            id="different-title"
            eyebrow={whyEspanoria.different.eyebrow}
            title={whyEspanoria.different.title}
            intro={whyEspanoria.different.intro}
          />
          <CardGrid items={whyEspanoria.different.items} className="mt-12" />
        </Container>
      </Section>

      <TeacherTeaser
        content={home.teacher}
        role={t.site.founderRole}
        portraitLabels={ui.portrait}
        aboutHref={localizeHref(locale, "/about")}
      />

      <Section tone="sand" labelledBy="questions-title">
        <Container size="narrow">
          <SectionHeading id="questions-title" eyebrow={home.parentQuestions.eyebrow} title={home.parentQuestions.title} />
          <div className="mt-10">
            <FaqList items={home.parentQuestions.items} />
          </div>
          <SourceLinks ids={home.parentQuestions.sources} labels={sourceLabels} className="mt-5" />
        </Container>
      </Section>

      <ComingSoon content={t.comingSoon} newTab={ui.newTab} tone="paper" />

      <CtaBanner
        id="final-cta-title"
        eyebrow={home.finalCta.eyebrow}
        title={home.finalCta.title}
        text={home.finalCta.text}
        primary={{ label: home.finalCta.primary, href: contactHref }}
        labels={{ whatsapp: home.finalCta.whatsapp, newTab: ui.newTab }}
      />

      <ReferenceList
        ids={citedReferences(home)}
        title={home.referencesSection.title}
        intro={home.referencesSection.intro}
        newTab={ui.newTab}
      />

      <JsonLd
        data={[
          faqJsonLd(home.parentQuestions.items),
          courseListJsonLd(
            [
              ...t.programmes.map((programme) => ({ name: programme.name, path: programme.href })),
              ...examKeys.map((key) => {
                const page = t.landingPages[key];
                return { name: page.hero.title, path: page.path };
              }),
            ].map((course) => ({ ...course, path: localizeHref(locale, course.path) })),
          ),
        ]}
      />
    </>
  );
}
