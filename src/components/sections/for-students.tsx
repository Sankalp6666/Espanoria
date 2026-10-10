import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { CheckList } from "./check-list";

type ForStudentsProps = {
  id: string;
  eyebrow: string;
  title: string;
  items: readonly string[];
};

/** A short section spoken to the student directly. */
export function ForStudents({ id, eyebrow, title, items }: ForStudentsProps) {
  return (
    <Section labelledBy={id}>
      <Container>
        <SectionHeading id={id} eyebrow={eyebrow} title={title} />
        <CheckList items={items} className="mt-10 text-lg md:grid-cols-2 md:gap-x-10 md:gap-y-5" />
      </Container>
    </Section>
  );
}
