import { problems } from "@/content/home";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProblemList() {
  return (
    <Section labelledBy="problems-title">
      <Container>
        <SectionHeading id="problems-title" eyebrow={problems.eyebrow} title={problems.title} />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {problems.items.map((item) => (
            <li
              key={item}
              className="reveal flex gap-4 rounded-2xl border border-cream-200 bg-cream-100 p-6 text-lg text-navy-900"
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
        <p className="mt-10 max-w-3xl font-serif text-xl text-navy-900 sm:text-2xl">
          <RichText text={problems.conclusion} />
        </p>
      </Container>
    </Section>
  );
}
