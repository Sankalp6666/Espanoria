import Link from "next/link";
import { aboutCta, aboutHero, aboutPath, aboutSeo, approach, credentials, meaning, promises, story } from "@/content/about";
import { site } from "@/content/site";
import { Portrait } from "@/components/brand/portrait";
import { CardGrid } from "@/components/sections/card-grid";
import { CheckList } from "@/components/sections/check-list";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, founderJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: aboutSeo.title,
  description: aboutSeo.description,
  keywords: aboutSeo.keywords,
  path: aboutPath,
});

const breadcrumbs = [
  { name: "Home", path: "/" as const },
  { name: "About", path: aboutPath },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={aboutHero.eyebrow} title={aboutHero.title} lead={aboutHero.lead} breadcrumbs={breadcrumbs} />

      <Section id="founder" labelledBy="story-title">
        <Container className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Portrait className="mx-auto max-w-[19rem] md:sticky md:top-28 md:max-w-sm" sizes="(min-width: 768px) 24rem, 19rem" />
          </div>
          <div>
            <p className="eyebrow">{site.founder.role}</p>
            <h2 id="story-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
              {story.title}
            </h2>
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg text-ink">
                <RichText text={paragraph} />
              </p>
            ))}

            <div className="mt-10 rounded-[1.75rem] border border-cream-200 bg-cream-100 p-6 sm:p-8">
              <h3 className="text-2xl font-semibold">{credentials.title}</h3>
              <CheckList items={credentials.items} className="mt-5" />
              <dl className="mt-6 grid gap-4 border-t border-cream-300 pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold tracking-[0.12em] text-terracotta-700 uppercase">
                    {credentials.experienceLabel}
                  </dt>
                  <dd className="mt-1 text-navy-900">
                    <RichText text={credentials.experience} />
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold tracking-[0.12em] text-terracotta-700 uppercase">
                    {credentials.qualificationsLabel}
                  </dt>
                  <dd className="mt-1 text-navy-900">
                    <RichText text={credentials.qualifications} />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="meaning-title">
        <Container size="narrow">
          <SectionHeading id="meaning-title" eyebrow={meaning.eyebrow} title={meaning.title} />
          {meaning.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg text-ink">
              <RichText text={paragraph} />
            </p>
          ))}
        </Container>
      </Section>

      <Section labelledBy="approach-title">
        <Container>
          <SectionHeading id="approach-title" eyebrow={approach.eyebrow} title={approach.title} intro={approach.intro} />
          <CardGrid items={approach.items} className="mt-12" />
          <Link
            href="/#research"
            className="mt-10 inline-flex items-center gap-2 font-semibold text-terracotta-700 underline underline-offset-4"
          >
            {approach.linkLabel}
            <IconArrowRight className="size-5" />
          </Link>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="promises-title">
        <Container size="narrow">
          <SectionHeading id="promises-title" eyebrow={promises.eyebrow} title={promises.title} />
          <CheckList items={promises.items} className="mt-10 text-lg" />
        </Container>
      </Section>

      <CtaBanner
        id="about-cta-title"
        eyebrow={aboutCta.eyebrow}
        title={aboutCta.title}
        text={aboutCta.text}
        primary={aboutCta.primary}
      />

      <JsonLd data={[founderJsonLd(story.summary), breadcrumbJsonLd(breadcrumbs)]} />
    </>
  );
}
