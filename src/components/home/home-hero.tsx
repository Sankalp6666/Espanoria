import { hero } from "@/content/home";
import { curricula, enquireLink, site } from "@/content/site";
import { Logo } from "@/components/brand/logo";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { Ornament } from "@/components/ui/ornament";
import { RichText } from "@/components/ui/rich-text";

export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="relative overflow-hidden bg-cream-50">
      <div aria-hidden="true" className="bg-azulejo-light absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 size-[34rem] rounded-full bg-terracotta-100/70 blur-3xl"
      />

      <Container className="relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow">
            <RichText text={hero.eyebrow} />
          </p>
          <h1 id="home-title" className="mt-5">
            <span className="block font-serif text-[clamp(2.1rem,11vw,5rem)] leading-[0.95] font-semibold tracking-[0.06em] text-navy-900 uppercase">
              {site.shortName}
            </span>
            <span className="sr-only"> — </span>
            <span className="mt-4 block font-serif text-[clamp(1.45rem,4.6vw,2.4rem)] leading-tight font-normal text-terracotta-700 italic">
              <span lang="es">Español</span> that stays in your <span lang="es">memoria</span>.
            </span>
          </h1>
          <Ornament className="mt-7" />
          <p className="mt-7 max-w-2xl text-lg text-ink sm:text-xl">
            <RichText text={hero.lead} />
          </p>
          <div className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <ButtonLink href={enquireLink.href}>
              {hero.primaryCta}
              <IconArrowRight className="size-5" />
            </ButtonLink>
            <ButtonAnchor href="#programmes" variant="secondary">
              {hero.secondaryCta}
            </ButtonAnchor>
          </div>
          <p className="mt-7 max-w-xl text-[0.97rem] text-ink-muted">{hero.teacherLine}</p>
        </div>

        <div className="mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-none">
          <div className="relative flex aspect-[4/5] flex-col items-center justify-center rounded-t-full border-4 border-white bg-navy-900 bg-azulejo px-6 pt-10 pb-8 text-center shadow-lift ring-1 ring-gold-400/60">
            <div className="w-[58%] max-w-[13.5rem]">
              <Logo size={216} fluid priority alt={`${site.name} logo`} />
            </div>
            <p className="mt-6 font-serif text-xl text-cream-50 sm:text-2xl">
              <span lang="es">Español</span>
              <span className="mx-2 text-gold-400">+</span>
              <span lang="es">Memoria</span>
            </p>
            <p className="mt-1 font-serif text-lg tracking-[0.18em] text-gold-400 uppercase">= {site.shortName}</p>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-cream-200 bg-white/70">
        <Container className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6">
          <p className="shrink-0 text-sm font-semibold tracking-[0.14em] text-terracotta-700 uppercase">
            Spanish for students of
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-serif text-lg text-navy-900">
            {curricula.map((name) => (
              <li key={name} className="flex items-center gap-5">
                {name}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
