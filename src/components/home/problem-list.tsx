import type { SiteContent } from "@/i18n/content";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProblemList({ content }: { content: SiteContent["home"]["problems"] }) {
  return (
    <Section labelledBy="problems-title">
      <Container>
        <SectionHeading id="problems-title" eyebrow={content.eyebrow} title={content.title} />
        <ul className="accent-cycle mt-10 grid gap-4 md:grid-cols-2">
          {content.items.map((item) => (
            <li
              key={item}
              className="tile-tint reveal flex gap-4 rounded-2xl border border-line p-6 text-lg text-heading"
            >
              <span aria-hidden="true" className="font-serif text-4xl leading-none text-terracotta-500">
                “
              </span>
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl font-serif text-xl text-heading sm:text-2xl">
          <RichText text={content.conclusion} />
        </p>
      </Container>
    </Section>
  );
}
