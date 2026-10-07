import { comingSoonSection, upcomingChannels, type UpcomingChannel } from "@/content/coming-soon";
import { Container } from "@/components/ui/container";
import { IconBook, IconInstagram, IconYouTube } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
import { Section, type SectionTone } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const channelIcons: Record<UpcomingChannel["id"], typeof IconBook> = {
  books: IconBook,
  youtube: IconYouTube,
  instagram: IconInstagram,
};

/** "Próximamente": Books, YouTube and Instagram, shown as coming soon until launched. */
export function ComingSoon({ tone = "sand" }: { tone?: Exclude<SectionTone, "navy"> }) {
  return (
    <Section tone={tone} labelledBy="coming-soon-title">
      <Container>
        <SectionHeading
          id="coming-soon-title"
          eyebrow={comingSoonSection.eyebrow}
          title={comingSoonSection.title}
          intro={comingSoonSection.text}
          align="center"
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {upcomingChannels.map((channel) => {
            const Icon = channelIcons[channel.id];
            const isLive = channel.status === "live" && channel.href;
            return (
              <li
                key={channel.id}
                className="reveal relative flex flex-col items-center rounded-2xl border border-dashed border-gold-500/70 bg-white/70 p-7 text-center"
              >
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-navy-900 text-gold-400">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{channel.name}</h3>
                <p className="mt-2 text-ink">
                  <RichText text={channel.summary} />
                </p>
                {isLive ? (
                  <a
                    href={channel.href ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 font-semibold text-terracotta-700 underline underline-offset-4"
                  >
                    Visit {channel.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="mt-5 inline-flex rounded-full bg-navy-900 px-4 py-1.5 text-sm font-semibold tracking-wide text-gold-300">
                    <span lang="es">Próximamente</span>
                    <span aria-hidden="true">&nbsp;·&nbsp;</span>
                    <span>Coming soon</span>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
