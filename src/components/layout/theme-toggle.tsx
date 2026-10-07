"use client";

import { useSyncExternalStore } from "react";
import { IconMoon, IconSun } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { THEME_STORAGE_KEY } from "@/lib/theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

function isDarkNow(): boolean {
  const chosen = document.documentElement.dataset.theme;
  return chosen === "dark" || (chosen !== "light" && window.matchMedia(DARK_QUERY).matches);
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

/**
 * Switches between light and dark mode. Until the visitor uses it, the site
 * follows the device's own setting.
 */
export function ThemeToggle({ label, className }: { label: string; className?: string }) {
  // The server cannot know the visitor's setting, so the state is only shown after loading.
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => null);

  function toggle() {
    const next = isDarkNow() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (e.g. private browsing); the switch still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark ?? undefined}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-heading/15 bg-card/70 text-heading transition-colors hover:border-heading/40",
        className,
      )}
    >
      <IconMoon className="size-5 dark:hidden" />
      <IconSun className="hidden size-5 dark:block" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
