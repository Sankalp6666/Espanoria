import type { SiteContent } from "@/i18n/content";
import { Container } from "@/components/ui/container";
import { IconCheck } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/** "The rote route" vs "The ESPAÑORIA way", row by row. */
export function Comparison({ content }: { content: SiteContent["home"]["comparison"] }) {
  return (
    // Clip sideways so the rows' slide-in (see gsap-effects.tsx) never adds a horizontal scroll.
    <Section id="method" tone="navy" labelledBy="comparison-title" className="overflow-x-clip">
      <Container>
        <SectionHeading id="comparison-title" eyebrow={content.eyebrow} title={content.title} intro={content.intro} />

        <div aria-hidden="true" className="mt-12 hidden grid-cols-2 gap-6 px-6 md:grid">
          <p className="text-sm font-semibold tracking-[0.16em] text-navy-200 uppercase">{content.roteLabel}</p>
          <p className="text-sm font-semibold tracking-[0.16em] text-gold-400 uppercase">{content.ourLabel}</p>
        </div>

        <ol data-gsap-compare className="mt-6 grid gap-3 md:mt-3">
          {content.rows.map((row) => (
            <li
              key={row.rote}
              className="reveal grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 md:grid-cols-2 md:gap-6 md:p-6"
            >
              <p className="text-navy-200">
                <span className="mb-1 block text-xs font-semibold tracking-[0.14em] uppercase md:sr-only">
                  {content.roteLabel}
                </span>
                <span className="line-through decoration-terracotta-400/70 decoration-1">
                  <RichText text={row.rote} />
                </span>
              </p>
              <p className="flex gap-3 font-semibold text-cream-50">
                <IconCheck className="mt-0.5 size-5 shrink-0 text-gold-400" />
                <span>
                  <span className="mb-1 block text-xs font-semibold tracking-[0.14em] text-gold-400 uppercase md:sr-only">
                    {content.ourLabel}
                  </span>
                  <RichText text={row.ours} />
                </span>
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
