import type { Metadata } from "next";
import type { LandingPageId } from "@/content/landing-pages";
import { pageDate } from "@/content/page-dates";
import { brand } from "@/content/site";
import { getContent, type SiteContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { CardGrid } from "@/components/sections/card-grid";
import { CheckList } from "@/components/sections/check-list";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FactsGrid } from "@/components/sections/facts-grid";
import { FaqList } from "@/components/sections/faq-list";
import { PageByline } from "@/components/sections/page-byline";
import { PageHero } from "@/components/sections/page-hero";
import { RelatedPages, type RelatedPage } from "@/components/sections/related-pages";
import { ReferenceList } from "@/components/home/reference-list";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-config";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd, onlineClassOffers, webPageJsonLd } from "@/lib/structured-data";

export type RelatedKey = "online" | "summer" | "winter" | LandingPageId;

/** Which other pages each page points to at the bottom. */
const relatedPages: Record<LandingPageId, readonly RelatedKey[]> = {
  ib: ["online", "igcse", "icse", "dele"],
  igcse: ["online", "ib", "icse", "dele"],
  icse: ["online", "ib", "igcse", "cbse"],
  cbse: ["online", "icse", "igcse", "gurugram"],
  dele: ["online", "ib", "igcse", "icse"],
  kids: ["online", "summer", "winter", "gurugram"],
  gurugram: ["online", "summer", "winter", "cbse"],
  tutor: ["online", "beginners", "fees", "kids"],
  beginners: ["online", "kids", "tutor", "fees"],
  fees: ["online", "tutor", "beginners", "summer"],
};

/** The title, summary and address of any page that can be linked to as a related page. */
export function relatedPageFor(t: SiteContent, key: RelatedKey): RelatedPage {
  switch (key) {
    case "online":
      return { title: t.onlineClasses.hero.title, text: t.onlineClasses.seo.description, href: t.onlineClasses.path };
    case "summer":
      return { title: t.summerCamp.hero.title, text: t.summerCamp.seo.description, href: t.summerCamp.path };
    case "winter":
      return { title: t.winterCamp.hero.title, text: t.winterCamp.seo.description, href: t.winterCamp.path };
    default: {
      const page = t.landingPages[key];
      return { title: page.hero.title, text: page.seo.description, href: page.path };
    }
  }
}

export async function landingMetadata(locale: Locale, id: LandingPageId): Promise<Metadata> {
  const page = (await getContent(locale)).landingPages[id];
  return {
    ...pageMetadata({ locale, path: page.path, seo: page.seo }),
    authors: [{ name: brand.founder.name, url: absoluteUrl(localizeHref(locale, "/about")) }],
  };
}

/** Shared layout for the IB, IGCSE, ICSE, CBSE, DELE, "Spanish for kids" and Gurugram pages. */
export async function LandingPage({ locale, id }: { locale: Locale; id: LandingPageId }) {
  const t = await getContent(locale);
  const page = t.landingPages[id];
  const sourceLabels = { source: t.ui.source, sources: t.ui.sourceList };
  const breadcrumbs = [
    { name: t.ui.home, path: localizeHref(locale, "/") },
    { name: page.labels.breadcrumb, path: localizeHref(locale, page.path) },
  ];
  const cta = { label: page.cta.primary.label, href: localizeHref(locale, page.cta.primary.href) };
  const related = relatedPages[id].map((key) => relatedPageFor(t, key));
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
        <ButtonAnchor href="#explainer" variant="secondary">
          {page.explainerButton}
        </ButtonAnchor>
      </PageHero>

      <Section labelledBy="landing-overview-title">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 id="landing-overview-title" className="text-3xl font-semibold sm:text-4xl">
              {page.overview.title}
            </h2>
            {page.overview.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg text-ink">
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          <div className="h-fit rounded-[1.75rem] border border-line bg-paper-alt p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{page.overview.asideTitle}</h3>
            <CheckList items={page.overview.aside} className="mt-5" />
          </div>
        </Container>
      </Section>

      <Section id="explainer" tone="sand" labelledBy="landing-explainer-title">
        <Container>
          <SectionHeading
            id="landing-explainer-title"
            eyebrow={page.explainer.eyebrow}
            title={page.explainer.title}
            intro={page.explainer.intro}
          />
          <CardGrid
            items={page.explainer.items}
            columns={page.explainer.columns}
            sourceLabels={sourceLabels}
            className="mt-12"
          />
        </Container>
      </Section>

      {page.compare ? (
        <Section labelledBy="landing-compare-title">
          <Container>
            <SectionHeading
              id="landing-compare-title"
              eyebrow={page.compare.eyebrow}
              title={page.compare.title}
              intro={page.compare.intro}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {page.compare.columns.map((column) => (
                <div key={column.title} className="reveal card-premium rounded-2xl border border-line bg-card/80 p-6 shadow-card sm:p-8">
                  <h3 className="text-xl font-semibold sm:text-[1.35rem]">{column.title}</h3>
                  <CheckList items={column.items} className="mt-5" />
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-3xl rounded-2xl border-s-4 border-gold-400 bg-paper-alt p-5 text-ink sm:p-6">
              <RichText text={page.compare.note} />
            </p>
          </Container>
        </Section>
      ) : null}

      {page.evidence ? (
        <Section tone="sand" labelledBy="landing-evidence-title">
          <Container>
            <SectionHeading
              id="landing-evidence-title"
              eyebrow={page.evidence.eyebrow}
              title={page.evidence.title}
              intro={page.evidence.intro}
            />
            <CardGrid
              items={page.evidence.items}
              columns={page.evidence.columns}
              sourceLabels={sourceLabels}
              className="mt-12"
            />
          </Container>
        </Section>
      ) : null}

      <Section tone="navy" labelledBy="landing-help-title">
        <Container>
          <SectionHeading id="landing-help-title" eyebrow={page.help.eyebrow} title={page.help.title} intro={page.help.intro} />
          <CardGrid items={page.help.items} columns={page.help.columns} variant="dark" className="mt-12" />
        </Container>
      </Section>

      <Section labelledBy="landing-facts-title">
        <Container>
          <SectionHeading id="landing-facts-title" eyebrow={page.facts.eyebrow} title={page.facts.title} />
          <div className="mt-10">
            <FactsGrid facts={page.facts.items} locale={locale} />
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="landing-faq-title">
        <Container size="narrow">
          <SectionHeading id="landing-faq-title" eyebrow={page.labels.faqEyebrow} title={t.ui.faqTitle} />
          <div className="mt-10">
            <FaqList items={page.faq} />
          </div>
        </Container>
      </Section>

      {page.sources.ids.length > 0 ? (
        <ReferenceList ids={page.sources.ids} title={page.sources.title} intro={page.sources.intro} newTab={t.ui.newTab} />
      ) : null}

      <CtaBanner
        id="landing-cta-title"
        eyebrow={page.cta.eyebrow}
        title={page.cta.title}
        text={page.cta.text}
        primary={cta}
        labels={{ whatsapp: t.ui.whatsappUs, newTab: t.ui.newTab }}
        note={t.ui.ctaNote}
        path={page.path}
      />

      <Section labelledBy="landing-more-title">
        <Container>
          <SectionHeading id="landing-more-title" eyebrow={t.ui.related.eyebrow} title={t.ui.related.title} />
          <div className="mt-10">
            <RelatedPages locale={locale} pages={related} linkLabel={t.ui.related.linkLabel} />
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
