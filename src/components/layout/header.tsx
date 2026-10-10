import { ScrollProgress } from "@/components/motion/scroll-progress";
import Link from "next/link";
import { getContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/brand/logo";
import { Wordmark } from "@/components/brand/wordmark";
import { LanguageMenu } from "./language-menu";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export async function Header({ locale }: { locale: Locale }) {
  const { navigation, ui } = await getContent(locale);
  const items = navigation.primary.map((item) => ({ ...item, href: localizeHref(locale, item.href) }));
  const enquire = { ...navigation.enquire, href: localizeHref(locale, navigation.enquire.href) };

  return (
    <header className="hairline hairline-bottom sticky top-0 z-40 border-b border-line/60 bg-paper/80 backdrop-blur-xl backdrop-saturate-150">
      <Container className="flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-3">
        <Link href={localizeHref(locale, "/")} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Logo size={44} />
          <Wordmark className="max-[22rem]:sr-only" />
          <span className="sr-only">{ui.homeLinkSuffix}</span>
        </Link>

        <nav aria-label={ui.mainNavLabel} className="hidden lg:block">
          <NavLinks items={items} layout="bar" />
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageMenu locale={locale} labels={ui.language} />
          <ThemeToggle label={ui.theme.darkMode} className="max-sm:hidden" />
          {/* At 1024–1279px the full menu needs the room (Contact is in it). */}
          <div className="hidden sm:block lg:hidden xl:block">
            <ButtonLink href={enquire.href} size="sm">
              {enquire.label}
            </ButtonLink>
          </div>
          <MobileMenu
            locale={locale}
            items={items}
            enquire={enquire}
            labels={{
              open: ui.openMenu,
              close: ui.closeMenu,
              menu: ui.menuLabel,
              mainNav: ui.mainNavLabel,
              whatsapp: ui.whatsappUs,
              newTab: ui.newTab,
              language: ui.language.label,
              darkMode: ui.theme.darkMode,
            }}
          />
        </div>
      </Container>
      <ScrollProgress />
    </header>
  );
}
