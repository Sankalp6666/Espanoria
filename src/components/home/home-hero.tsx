import type { Route } from "next";
import { brand, curricula } from "@/content/site";
import type { SiteContent } from "@/i18n/content";
import { Logo } from "@/components/brand/logo";
import { BorderBeam } from "@/components/motion/border-beam";
import { Marquee } from "@/components/motion/marquee";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { Glow } from "@/components/ui/glow";
import { Ornament } from "@/components/ui/ornament";
import { RichText } from "@/components/ui/rich-text";

type HomeHeroProps = {
  hero: SiteContent["home"]["hero"];
  tagline: string;
  logoAlt: string;
  /** The enquiry page, already in the page's language. */
  enquireHref: Route;
};

export function HomeHero({ hero, tagline, logoAlt, enquireHref }: HomeHeroProps) {
  return (
    <section aria-labelledby="home-title" className="relative overflow-hidden bg-paper">
      <div aria-hidden="true" className="bg-azulejo-light absolute inset-0" />
      <Glow />

      <Container className="relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-24">
        <div>
          {/* The small line above the name is part of the heading, so the page's main heading says what the site is about. */}
          <h1 id="home-title">
            <span className="eyebrow section-eyebrow hero-rise block leading-normal">
              <RichText text={hero.eyebrow} />
            </span>
            <span className="sr-only"> — </span>
            <span
              lang="es"
              className="hero-rise mt-5 block font-serif [--d:80ms] text-[clamp(2.1rem,11vw,5rem)] leading-[0.95] font-semibold tracking-[0.06em] text-heading uppercase"
            >
              {brand.shortName}
            </span>
            <span className="sr-only"> — </span>
            <span className="hero-rise mt-4 block font-serif [--d:180ms] text-[clamp(1.45rem,4.6vw,2.4rem)] leading-tight font-normal italic text-gradient">
              <RichText text={tagline} />
            </span>
          </h1>
          <Ornament className="hero-rise mt-7 [--d:260ms]" />
          <p className="hero-rise mt-7 max-w-2xl text-lg text-ink [--d:320ms] sm:text-xl">
            <RichText text={hero.lead} />
          </p>
          <div className="hero-rise mt-9 flex flex-col gap-3 [--d:420ms] xs:flex-row xs:flex-wrap">
            <ButtonLink href={enquireHref}>
              {hero.primaryCta}
              <IconArrowRight className="size-5 rtl:-scale-x-100" />
            </ButtonLink>
            <ButtonAnchor href="#programmes" variant="secondary">
              {hero.secondaryCta}
            </ButtonAnchor>
          </div>
          <p className="hero-rise mt-7 max-w-xl text-[0.97rem] text-ink-muted [--d:520ms]">{hero.teacherLine}</p>
        </div>

        <div data-gsap-parallax className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-none">
          <div className="hero-pop relative [--d:200ms]">
          <div aria-hidden="true" className="logo-halo absolute -inset-[4%] rounded-full" />
          <div className="float-gentle relative flex aspect-[4/5] flex-col items-center justify-center rounded-t-full border-4 border-card bg-navy-900 bg-azulejo px-6 pt-10 pb-8 text-center shadow-lift ring-1 ring-gold-400/60">
            <div className="w-[68%] max-w-[15rem]">
              <Logo size={240} fluid priority alt={logoAlt} className="drop-shadow-[0_10px_24px_rgb(0_0_0/0.35)]" />
            </div>
            <p lang="es" dir="ltr" className="mt-6 font-serif text-xl text-cream-50 sm:text-2xl">
              Español
              <span className="mx-2 text-gold-400">+</span>
              Memoria
            </p>
            <p lang="es" dir="ltr" className="mt-1 font-serif text-lg tracking-[0.18em] text-gold-400 uppercase">
              = {brand.shortName}
            </p>
            <BorderBeam size={160} duration={10} borderWidth={3} />
            <BorderBeam size={160} duration={10} delay={5} borderWidth={3} colorFrom="#14a497" colorTo="#8b5cf6" />
          </div>
          </div>
        </div>
      </Container>

      <div className="hairline hairline-top relative bg-card/70 backdrop-blur-md">
        <Container className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6">
          <p className="shrink-0 text-sm font-semibold tracking-[0.14em] text-accent uppercase">
            {hero.curriculaLabel}
          </p>
          <Marquee pauseOnHover className="min-w-0 flex-1 [--duration:28s]">
            <ul lang="en" className="flex shrink-0 items-center gap-(--gap) font-serif text-lg text-heading">
              {curricula.map((name) => (
                <li key={name} className="flex items-center gap-(--gap) whitespace-nowrap">
                  {name}
                  <span aria-hidden="true" className="text-coral-500">✦</span>
                </li>
              ))}
            </ul>
          </Marquee>
        </Container>
      </div>
    </section>
  );
}
