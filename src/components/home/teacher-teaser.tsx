import type { Route } from "next";
import { brand } from "@/content/site";
import type { SiteContent } from "@/i18n/content";
import { Portrait } from "@/components/brand/portrait";
import { CheckList } from "@/components/sections/check-list";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";

type TeacherTeaserProps = {
  content: SiteContent["home"]["teacher"];
  role: string;
  portraitLabels: { alt: string; placeholder: string };
  /** The About page, already in the page's language. */
  aboutHref: Route;
};

export function TeacherTeaser({ content, role, portraitLabels, aboutHref }: TeacherTeaserProps) {
  return (
    <Section labelledBy="teacher-title">
      <Container className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Portrait
          labels={portraitLabels}
          className="mx-auto max-w-[19rem] md:max-w-sm"
          sizes="(min-width: 768px) 24rem, 19rem"
        />
        <div>
          <p className="eyebrow section-eyebrow">
            <RichText text={content.eyebrow} />
          </p>
          <h2 id="teacher-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem]">
            {content.title}
          </h2>
          <p lang="en" className="mt-6 font-serif text-2xl text-heading">
            {brand.founder.name}
          </p>
          <p className="mt-1 text-sm font-semibold tracking-[0.14em] text-accent uppercase">{role}</p>
          <CheckList items={content.highlights} className="mt-6" />
          <p className="mt-6 text-lg text-ink">
            <RichText text={content.text} />
          </p>
          <ButtonLink href={aboutHref} variant="secondary" className="mt-8">
            {content.cta}
            <IconArrowRight className="size-5 rtl:-scale-x-100" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
