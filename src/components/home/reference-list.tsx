import { references, type ReferenceId } from "@/content/references";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type ReferenceListProps = {
  ids: readonly ReferenceId[];
  title: string;
  intro: string;
};

/** The full list of sources cited on the page; "Source:" links jump here. */
export function ReferenceList({ ids, title, intro }: ReferenceListProps) {
  return (
    <Section tone="sand" labelledBy="references-title" className="py-14 sm:py-16 lg:py-16">
      <Container>
        <h2 id="references-title" className="text-2xl font-semibold sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-3xl text-ink-muted">{intro}</p>
        <ol className="mt-8 grid list-decimal gap-x-10 gap-y-3 pl-5 text-sm text-ink marker:text-ink-muted md:grid-cols-2">
          {ids.map((id) => {
            const reference = references[id];
            return (
              <li key={id} id={`ref-${id}`} className="scroll-mt-28 pl-1">
                {reference.citation}
                {"url" in reference && reference.url ? (
                  <>
                    {" "}
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-terracotta-700 underline underline-offset-2"
                    >
                      {reference.url.replace(/^https?:\/\//, "")}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </>
                ) : null}
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
