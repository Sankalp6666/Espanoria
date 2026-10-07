import { nameStory } from "@/content/home";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SourceLinks } from "@/components/sections/source-links";

export function NameStory() {
  return (
    <Section tone="sand" labelledBy="name-story-title">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div aria-hidden="true" className="reveal min-w-0 rounded-[2rem] border border-cream-200 bg-cream-50 px-5 py-8 text-center shadow-card xs:px-8 sm:p-12">
          <p className="font-serif text-[1.7rem] text-navy-900 xs:text-3xl sm:text-4xl">Español</p>
          <p className="my-2 font-serif text-3xl text-gold-500">+</p>
          <p className="font-serif text-[1.7rem] text-navy-900 xs:text-3xl sm:text-4xl">Memoria</p>
          <div className="mx-auto my-5 h-px w-24 bg-gold-500" />
          <p className="font-serif text-2xl font-semibold tracking-[0.1em] text-terracotta-700 uppercase xs:text-3xl sm:text-4xl">
            Españoria
          </p>
        </div>
        <div className="min-w-0">
          <p className="eyebrow">
            <RichText text={nameStory.eyebrow} />
          </p>
          <h2 id="name-story-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem]">
            {nameStory.title}
          </h2>
          {nameStory.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-lg text-ink">
              <RichText text={paragraph} />
            </p>
          ))}
          <SourceLinks ids={nameStory.sources} className="mt-5" />
        </div>
      </Container>
    </Section>
  );
}
