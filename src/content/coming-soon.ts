/**
 * Channels that are planned but not launched yet.
 *
 * To launch one later: change its status to "live", add its link in `href`,
 * and (for Books) add a page. Everything that lists these items updates itself.
 */
export type UpcomingChannel = {
  id: "books" | "youtube" | "instagram";
  name: string;
  status: "coming-soon" | "live";
  /** Public link — add it only when the channel is live. */
  href: string | null;
  summary: string;
};

const upcomingChannels: readonly UpcomingChannel[] = [
  {
    id: "books",
    name: "Spanish textbooks",
    status: "coming-soon",
    href: null,
    summary:
      "Spanish textbooks written for students of IB, Cambridge, OxfordAQA and ICSE schools, and for CBSE schools from Class 6 to Class 12.",
  },
  {
    id: "youtube",
    name: "YouTube",
    status: "coming-soon",
    href: null,
    summary: "Free Spanish lessons, pronunciation tips and grammar explained simply, on video.",
  },
  {
    id: "instagram",
    name: "Instagram",
    status: "coming-soon",
    href: null,
    summary: "Everyday Spanish, culture and a little inspiration in your feed.",
  },
];

const comingSoonSection = {
  eyebrow: "_Próximamente_",
  title: "More ways to learn are on the way",
  text: "We are preparing more ways to keep Spanish part of everyday life. Want to hear when they launch? _¡Escríbenos!_ Send us a message and we will let you know.",
} as const;

export const comingSoon = {
  section: comingSoonSection,
  channels: upcomingChannels,
  /** Badge on channels that have not launched yet. */
  badge: "Coming soon",
  /** {name} is replaced with the channel's name. */
  visit: "Visit {name}",
} as const;
