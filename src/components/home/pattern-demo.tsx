import type { SiteContent } from "@/i18n/content";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/** Shows, with a real verb, how understanding one pattern unlocks many words. */
export function PatternDemo({ content }: { content: SiteContent["home"]["patternDemo"] }) {
  const { verb, forms, agreement, columns } = content;

  return (
    <Section tone="sand" labelledBy="pattern-title">
      <Container>
        <SectionHeading id="pattern-title" eyebrow={content.eyebrow} title={content.title} intro={content.intro} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal self-start overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-card">
            <table data-gsap-endings className="w-full border-collapse text-start">
              <caption className="bg-navy-900 px-6 py-4 text-start font-serif text-lg text-cream-50">
                <span lang="es" className="font-semibold">
                  {verb.infinitive}
                </span>{" "}
                <span className="text-navy-200">
                  ({verb.meaning}) — {content.tense}
                </span>
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">{columns.pronoun}</th>
                  <th scope="col">{columns.spanish}</th>
                  <th scope="col">{columns.meaning}</th>
                </tr>
              </thead>
              <tbody>
                {forms.map((form) => (
                  <tr key={form.person} className="border-b border-line last:border-b-0">
                    <th scope="row" lang="es" className="w-[30%] px-4 py-3 text-start font-semibold text-ink-muted sm:px-6">
                      {form.person}
                    </th>
                    <td lang="es" dir="ltr" className="px-2 py-3 text-start font-serif text-xl text-heading sm:text-2xl">
                      {verb.stem}
                      <strong className="font-semibold text-accent">{form.ending}</strong>
                    </td>
                    <td className="px-4 py-3 text-[0.95rem] text-ink-muted sm:px-6">{form.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-6">
            <div className="reveal rounded-[1.75rem] border border-line bg-paper p-6 sm:p-7">
              <h3 className="text-xl font-semibold">{content.sameEndingsTitle}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {content.sameEndings.map((word) => (
                  <li key={word} className="rounded-full border border-gold-500/50 bg-card px-3 py-1.5 text-[0.95rem] text-heading">
                    <RichText text={word} />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-ink">
                <RichText text={content.irregularNote} />
              </p>
            </div>

            <div className="reveal rounded-[1.75rem] border border-line bg-card p-6 shadow-card sm:p-7">
              <h3 className="text-xl font-semibold">{agreement.title}</h3>
              <p className="mt-3 text-ink">
                <RichText text={agreement.text} />
              </p>
              <div className="mt-5 grid gap-4 xs:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold tracking-[0.12em] text-accent uppercase">{agreement.spanishLabel}</p>
                  <ul className="mt-2 grid gap-2">
                    {agreement.spanish.map((example) => (
                      <li key={example.phrase}>
                        <span lang="es" className="font-serif text-lg text-heading">
                          {example.phrase}
                        </span>
                        <span className="block text-sm text-ink-muted">{example.meaning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-[0.12em] text-accent uppercase">{agreement.hindiLabel}</p>
                  <ul className="mt-2 grid gap-2">
                    {agreement.hindi.map((example) => (
                      <li key={example.phrase}>
                        <span lang="hi" className="text-lg text-heading">
                          {example.phrase}
                        </span>
                        <span className="block text-sm text-ink-muted">{example.meaning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
