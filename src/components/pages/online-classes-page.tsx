import type { Metadata } from "next";
import { pageDate } from "@/content/page-dates";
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
import { RelatedPages } from "@/components/sections/related-pages";
import { relatedPageFor } from "@/components/pages/landing-page";
import { Steps } from "@/components/sections/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-config";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd, onlineClassOffers, webPageJsonLd } from "@/lib/structured-data";

/** The pages for each exam and age group, linked under the curricula we support. */
const examKeys = ["ib", "igcse", "icse", "cbse", "dele", "kids"] as const;

export async function onlineClassesMetadata(locale: Locale): Promise<Metadata> {
  const { onlineClasses } = await getContent(locale);
  return {
    ...pageMetadata({ locale, path: onlineClasses.path, seo: onlineClasses.seo }),
    authors: [{ name: brand.founder.name, url: absoluteUrl(localizeHref(locale, "/about")) }],
  };
}

export async function OnlineClassesPage({ locale }: { locale: Locale }) {
  const t = await getContent(locale);
  const page = t.onlineClasses;
  const why = t.whyEspanoria;
  const breadcrumbs = [
    { name: t.ui.home, path: localizeHref(locale, "/") },
    { name: page.labels.breadcrumb, path: localizeHref(locale, page.path) },
  ];
  const cta = { label: page.cta.primary.label, href: localizeHref(locale, page.cta.primary.href) };
  const reviewedOn = pageDate(page.path);

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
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
              pageTitle={`${page.hero.title} | ${brand.displayName}`}
              pageUrl={absoluteUrl(localizeHref(locale, page.path))}
            />
          ) : null
        }
      >
        <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        <ButtonAnchor href="#timings-and-fees" variant="secondary">
          {page.hero.detailsButton}
        </ButtonAnchor>
      </PageHero>

      <Section labelledBy="online-overview-title">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 id="online-overview-title" className="text-3xl font-semibold sm:text-4xl">
              {page.overview.title}
            </h2>
            {page.overview.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg text-ink">
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          <div className="h-fit rounded-[1.75rem] border border-line bg-paper-alt p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{why.differentShort.title}</h3>
            <CheckList items={why.differentShort.items} className="mt-5" />
          </div>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="families-title">
        <Container>
          <SectionHeading
            id="families-title"
            eyebrow={why.families.eyebrow}
            title={why.families.title}
            intro={why.families.intro}
          />
          <CardGrid items={why.families.items} variant="dark" className="mt-12" />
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
          <div className="mt-8 max-w-3xl rounded-2xl border-s-4 border-gold-400 bg-paper-alt p-5 sm:p-6">
            <p className="eyebrow">{page.curricula.dele.eyebrow}</p>
            <h3 className="mt-2 text-xl font-semibold sm:text-[1.35rem]">{page.curricula.dele.title}</h3>
            <p className="mt-2 text-ink">
              <RichText text={page.curricula.dele.text} />
            </p>
          </div>
          <p className="mt-8 max-w-3xl text-ink-muted">
            <RichText text={page.curricula.otherNote} />
          </p>

          <div className="mt-20">
            <SectionHeading
              id="online-exams-title"
              eyebrow={t.home.examsSection.eyebrow}
              title={t.home.examsSection.title}
              intro={t.home.examsSection.intro}
            />
            <div className="mt-10">
              <RelatedPages
                locale={locale}
                pages={examKeys.map((key) => relatedPageFor(t, key))}
                linkLabel={t.ui.related.linkLabel}
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="formats-title">
        <Container>
          <SectionHeading id="formats-title" eyebrow={page.labels.formatsEyebrow} title={page.formats.title} />
          <CardGrid items={page.formats.items} columns={3} variant="dark" className="mt-12" />
        </Container>
      </Section>

      <ForStudents
        id="online-students-title"
        eyebrow={why.forStudents.eyebrow}
        title={why.forStudents.online.title}
        items={why.forStudents.online.items}
      />

      <Section id="timings-and-fees" tone="sand" labelledBy="practicalities-title">
        <Container>
          <SectionHeading
            id="practicalities-title"
            eyebrow={page.labels.practicalitiesEyebrow}
            title={page.practicalities.title}
          />
          <div className="mt-10">
            <FactsGrid facts={page.practicalities.facts} locale={locale} />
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
        note={t.ui.ctaNote}
        path={page.path}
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
            offers: onlineClassOffers,
          }),
          faqJsonLd(page.faq),
          breadcrumbJsonLd(breadcrumbs),
          ...(reviewedOn
            ? [webPageJsonLd({ locale, path: page.path, name: page.hero.title, description: page.seo.description, reviewedOn })]
            : []),
        ]}
      />
    </>
  );
}
