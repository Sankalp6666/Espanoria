import { patternDemo } from "@/content/home";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/** Shows, with a real verb, how understanding one pattern unlocks many words. */
export function PatternDemo() {
  const { verb, forms, agreement } = patternDemo;

  return (
    <Section tone="sand" labelledBy="pattern-title">
      <Container>
        <SectionHeading id="pattern-title" eyebrow={patternDemo.eyebrow} title={patternDemo.title} intro={patternDemo.intro} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal self-start overflow-hidden rounded-[1.75rem] border border-cream-200 bg-white shadow-card">
            <table className="w-full border-collapse text-left">
              <caption className="bg-navy-900 px-6 py-4 text-left font-serif text-lg text-cream-50">
                <span lang="es" className="font-semibold">
                  {verb.infinitive}
                </span>{" "}
                <span className="text-navy-200">({verb.meaning}) — present tense</span>
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Person</th>
                  <th scope="col">Spanish</th>
                  <th scope="col">English</th>
                </tr>
              </thead>
              <tbody>
                {forms.map((form) => (
                  <tr key={form.person} className="border-b border-cream-200 last:border-b-0">
                    <th scope="row" lang="es" className="w-[30%] px-4 py-3 font-semibold text-ink-muted sm:px-6">
                      {form.person}
                    </th>
                    <td lang="es" className="px-2 py-3 font-serif text-xl text-navy-900 sm:text-2xl">
                      {verb.stem}
                      <strong className="font-semibold text-terracotta-700">{form.ending}</strong>
                    </td>
                    <td className="px-4 py-3 text-[0.95rem] text-ink-muted sm:px-6">{form.english}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-6">
            <div className="reveal rounded-[1.75rem] border border-cream-200 bg-cream-50 p-6 sm:p-7">
              <h3 className="text-xl font-semibold">The same endings work for…</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {patternDemo.sameEndings.map((word) => (
                  <li key={word} className="rounded-full border border-gold-500/50 bg-white px-3 py-1.5 text-[0.95rem] text-navy-900">
                    <RichText text={word} />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-ink">
                <RichText text={patternDemo.irregularNote} />
              </p>
            </div>

            <div className="reveal rounded-[1.75rem] border border-cream-200 bg-white p-6 shadow-card sm:p-7">
              <h3 className="text-xl font-semibold">{agreement.title}</h3>
              <p className="mt-3 text-ink">{agreement.text}</p>
              <div className="mt-5 grid gap-4 xs:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold tracking-[0.12em] text-terracotta-700 uppercase">Spanish</p>
                  <ul className="mt-2 grid gap-2">
                    {agreement.spanish.map((example) => (
                      <li key={example.phrase}>
                        <span lang="es" className="font-serif text-lg text-navy-900">
                          {example.phrase}
                        </span>
                        <span className="block text-sm text-ink-muted">{example.english}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-[0.12em] text-terracotta-700 uppercase">Hindi</p>
                  <ul className="mt-2 grid gap-2">
                    {agreement.hindi.map((example) => (
                      <li key={example.phrase}>
                        <span lang="hi" className="text-lg text-navy-900">
                          {example.phrase}
                        </span>
                        <span className="block text-sm text-ink-muted">{example.english}</span>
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
