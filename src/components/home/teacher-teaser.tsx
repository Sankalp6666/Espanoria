import { teacher } from "@/content/home";
import { Portrait } from "@/components/brand/portrait";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";

export function TeacherTeaser() {
  return (
    <Section labelledBy="teacher-title">
      <Container className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Portrait className="mx-auto max-w-[19rem] md:max-w-sm" sizes="(min-width: 768px) 24rem, 19rem" />
        <div>
          <p className="eyebrow">
            <RichText text={teacher.eyebrow} />
          </p>
          <h2 id="teacher-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem]">
            {teacher.title}
          </h2>
          <p className="mt-6 font-serif text-2xl text-navy-900">{teacher.name}</p>
          <p className="mt-1 text-sm font-semibold tracking-[0.14em] text-terracotta-700 uppercase">{teacher.role}</p>
          <p className="mt-5 text-lg text-ink">
            <RichText text={teacher.text} />
          </p>
          <ButtonLink href="/about" variant="secondary" className="mt-8">
            {teacher.cta}
            <IconArrowRight className="size-5" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
