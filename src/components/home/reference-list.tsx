import { references, type ReferenceId } from "@/content/references";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type ReferenceListProps = {
  ids: readonly ReferenceId[];
  title: string;
  intro: string;
  newTab: string;
};

/** The full list of sources cited on the page; "Source:" links jump here. Citations stay in their original language. */
export function ReferenceList({ ids, title, intro, newTab }: ReferenceListProps) {
  return (
    <Section tone="sand" labelledBy="references-title" className="py-14 sm:py-16 lg:py-16">
      <Container>
        <h2 id="references-title" className="text-2xl font-semibold sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-3xl text-ink-muted">{intro}</p>
        <ol
          dir="ltr"
          className="mt-8 grid list-decimal gap-x-10 gap-y-3 ps-5 text-start text-sm text-ink marker:text-ink-muted md:grid-cols-2"
        >
          {ids.map((id) => {
            const reference = references[id];
            return (
              <li key={id} id={`ref-${id}`} className="scroll-mt-28 ps-1">
                <span lang="en">{reference.citation}</span>
                {"url" in reference && reference.url ? (
                  <>
                    {" "}
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-accent underline underline-offset-2"
                    >
                      <span lang="en">{reference.url.replace(/^https?:\/\//, "")}</span>
                      <span className="sr-only"> {newTab}</span>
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
