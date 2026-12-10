"use client";

import type { MouseEvent } from "react";
import { useRouter } from "next/navigation";

import { localeMeta, locales, type Locale } from "@/content/site";
import { cn } from "@/lib/cn";
import { rememberLocale } from "@/lib/locale";

type LocaleSwitcherProps = {
  locale: Locale;
  label: string;
  tone?: "light" | "dark";
  onNavigate?: () => void;
  className?: string;
};

export function LocaleSwitcher({
  locale,
  label,
  tone = "light",
  onNavigate,
  className,
}: LocaleSwitcherProps) {
  const isDark = tone === "dark";
  const router = useRouter();

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    target: Locale,
    isActive: boolean,
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onNavigate?.();

    if (isActive) return;

    const hash = window.location.hash;
    rememberLocale(target);
    router.push(`/${target}${hash}`);
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border p-0.5",
        isDark ? "border-paper/15 bg-paper/5" : "border-line bg-paper/70",
        className,
      )}
    >
      {locales.map((code) => {
        const isActive = code === locale;

        return (
          <a
            key={code}
            href={`/${code}`}
            hrefLang={localeMeta[code].htmlLang}
            lang={localeMeta[code].htmlLang}
            aria-current={isActive ? "page" : undefined}
            aria-label={localeMeta[code].label}
            title={localeMeta[code].label}
            onClick={(event) => handleClick(event, code, isActive)}
            className={cn(
              "inline-flex h-8 min-w-9 items-center justify-center rounded-full px-2.5 text-[11px] font-semibold tracking-[0.08em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2",
              isActive
                ? isDark
                  ? "bg-paper text-ink"
                  : "bg-ink text-paper"
                : isDark
                  ? "text-paper/60 hover:text-paper"
                  : "text-ink/60 hover:text-ink",
              isDark ? "focus-visible:outline-paper" : "focus-visible:outline-ink",
            )}
          >
            {localeMeta[code].shortLabel}
          </a>
        );
      })}
    </div>
  );
}
