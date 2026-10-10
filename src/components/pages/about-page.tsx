import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { Portrait } from "@/components/brand/portrait";
import { TracingLine } from "@/components/motion/tracing-line";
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

export async function aboutMetadata(locale: Locale): Promise<Metadata> {
  const { about } = await getContent(locale);
  return pageMetadata({ locale, path: about.path, seo: about.seo });
}

export async function AboutPage({ locale }: { locale: Locale }) {
  const t = await getContent(locale);
  const { about } = t;
  const { background } = about;
  const breadcrumbs = [
    { name: t.ui.home, path: localizeHref(locale, "/") },
    { name: about.labels.breadcrumb, path: localizeHref(locale, about.path) },
  ];

  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        lead={about.hero.lead}
        breadcrumbs={breadcrumbs}
        breadcrumbLabel={t.ui.breadcrumbLabel}
      />

      <Section id="founder" labelledBy="story-title">
        <Container className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Portrait
              labels={t.ui.portrait}
              className="mx-auto max-w-[19rem] md:sticky md:top-28 md:max-w-sm"
              sizes="(min-width: 768px) 24rem, 19rem"
            />
          </div>
          <div>
            <p className="eyebrow section-eyebrow">{t.site.founderRole}</p>
            <h2 id="story-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
              {about.story.title}
            </h2>
            {about.story.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg text-ink">
                <RichText text={paragraph} />
              </p>
            ))}

            <div className="mt-10 rounded-[1.75rem] border border-line bg-paper-alt p-6 sm:p-8">
              <h3 className="text-2xl font-semibold">{about.credentials.title}</h3>
              <CheckList items={about.credentials.items} className="mt-5" />
              <dl className="mt-6 grid gap-4 border-t border-line-strong pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold tracking-[0.12em] text-accent uppercase">
                    {about.credentials.experienceLabel}
                  </dt>
                  <dd className="mt-1 text-heading">
                    <RichText text={about.credentials.experience} />
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold tracking-[0.12em] text-accent uppercase">
                    {about.credentials.levelLabel}
                  </dt>
                  <dd className="mt-1 text-heading">
                    <RichText text={about.credentials.level} />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="background-title">
        <Container>
          <SectionHeading id="background-title" eyebrow={background.eyebrow} title={background.title} />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              <h3 className="text-2xl font-semibold">{background.spanishQualifications.title}</h3>
              <CheckList items={background.spanishQualifications.items} className="mt-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-2xl font-semibold">{background.experience.title}</h3>
              <ol className="relative mt-6 grid gap-7 border-s-2 border-line-strong ps-6">
                <TracingLine className="-start-0.5 w-0.5" />
                {background.experience.items.map((item) => (
                  <li key={item.text} className="relative">
                    <span
                      aria-hidden="true"
                      className="dot-gradient absolute top-1.5 -start-[calc(1.875rem+1px)] size-3 rounded-full"
                    />
                    <p className="text-sm font-semibold tracking-[0.12em] text-accent uppercase">{item.period}</p>
                    <p className="mt-1 text-ink">
                      <RichText text={item.text} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-14 border-t border-line-strong pt-12">
            <h3 className="text-2xl font-semibold">{background.recognition.title}</h3>
            <CheckList items={background.recognition.items} className="mt-6 md:grid-cols-2 md:gap-x-10" />
          </div>
          <div className="mt-14 grid gap-12 border-t border-line-strong pt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {[background.teaching, background.other, background.skills].map((group) => (
              <div key={group.title} className="min-w-0">
                <h3 className="text-2xl font-semibold">{group.title}</h3>
                <CheckList items={group.items} className="mt-6" />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section labelledBy="meaning-title">
        <Container size="narrow">
          <SectionHeading id="meaning-title" eyebrow={about.meaning.eyebrow} title={about.meaning.title} />
          {about.meaning.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg text-ink">
              <RichText text={paragraph} />
            </p>
          ))}
        </Container>
      </Section>

      <Section tone="sand" labelledBy="approach-title">
        <Container>
          <SectionHeading id="approach-title" eyebrow={about.approach.eyebrow} title={about.approach.title} intro={about.approach.intro} />
          <CardGrid items={about.approach.items} className="mt-12" />
          <Link
            href={localizeHref(locale, "/#research")}
            className="mt-10 inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-4"
          >
            {about.approach.linkLabel}
            <IconArrowRight className="size-5 rtl:-scale-x-100" />
          </Link>
        </Container>
      </Section>

      <Section tone="navy" labelledBy="promises-title">
        <Container size="narrow">
          <SectionHeading id="promises-title" eyebrow={about.promises.eyebrow} title={about.promises.title} />
          <CheckList items={about.promises.items} className="mt-10 text-lg" />
        </Container>
      </Section>

      <CtaBanner
        id="about-cta-title"
        eyebrow={about.cta.eyebrow}
        title={about.cta.title}
        text={about.cta.text}
        primary={{ label: about.cta.primary.label, href: localizeHref(locale, about.cta.primary.href) }}
        labels={{ whatsapp: t.ui.whatsappUs, newTab: t.ui.newTab }}
        note={t.ui.ctaNote}
      />

      <JsonLd
        data={[
          founderJsonLd({ locale, description: about.story.summary, jobTitle: t.site.founderRole }),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
    </>
  );
}
