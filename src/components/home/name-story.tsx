import type { SiteContent } from "@/i18n/content";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SourceLinks, type SourceLabels } from "@/components/sections/source-links";

type NameStoryProps = {
  content: SiteContent["home"]["nameStory"];
  sourceLabels: SourceLabels;
};

export function NameStory({ content, sourceLabels }: NameStoryProps) {
  return (
    <Section tone="sand" labelledBy="name-story-title">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div
          aria-hidden="true"
          lang="es"
          dir="ltr"
          className="reveal card-premium min-w-0 rounded-[2rem] border border-line bg-paper px-5 py-8 text-center shadow-card xs:px-8 sm:p-12"
        >
          <p className="font-serif text-[1.7rem] text-heading xs:text-3xl sm:text-4xl">Español</p>
          <p className="my-2 font-serif text-3xl text-gold-500">+</p>
          <p className="font-serif text-[1.7rem] text-heading xs:text-3xl sm:text-4xl">Memoria</p>
          <div className="line-gradient mx-auto my-5 h-px w-24" />
          <p className="font-serif text-2xl font-semibold tracking-[0.1em] uppercase text-gradient xs:text-3xl sm:text-4xl">
            Españoria
          </p>
        </div>
        <div className="min-w-0">
          <p className="eyebrow section-eyebrow">
            <RichText text={content.eyebrow} />
          </p>
          <h2 id="name-story-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem]">
            <RichText text={content.title} />
          </h2>
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg text-ink">
              <RichText text={paragraph} />
            </p>
          ))}
          <SourceLinks ids={content.sources} labels={sourceLabels} className="mt-5" />
        </div>
      </Container>
    </Section>
  );
}
