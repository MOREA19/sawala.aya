"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { iconRegistry } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import type { Locale, SiteContent } from "@/content/site";
import { cn } from "@/lib/cn";
import { easeBrand } from "@/lib/motion";
import { startLenis, stopLenis } from "@/lib/lenis";

const MenuIcon = iconRegistry.menu;
const CloseIcon = iconRegistry.close;

export function Navbar({ content, locale }: { content: SiteContent; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const menuRef = useRef<HTMLDivElement>(null);
  const nav = content.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveId(visible.target.id);
      },
      {
        rootMargin: "-38% 0px -52% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [nav]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopLenis();

    const focusFrame = window.requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>("[data-menu-close]")?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const isInside = menuRef.current.contains(document.activeElement);

      if (event.shiftKey && (document.activeElement === first || !isInside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !isInside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      startLenis();
      previouslyFocused?.focus();
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-brand",
        scrolled || open
          ? "border-b border-line/80 bg-mist/85 shadow-[0_1px_0_rgba(0,19,15,0.02)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <a
          href="#home"
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          aria-label={content.ui.logoHome}
          onClick={() => setActiveId("home")}
        >
          <Logo preload />
        </a>

        <nav aria-label={content.ui.primaryNav} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {content.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "group relative inline-flex items-center py-2 text-[13px] font-medium tracking-wide transition-colors duration-300",
                      isActive ? "text-ink" : "text-ink/60 hover:text-ink",
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ink transition-transform duration-500 ease-brand group-hover:origin-left group-hover:scale-x-100",
                        isActive && "origin-left scale-x-100",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LocaleSwitcher locale={locale} label={content.ui.changeLanguage} />
          <Button href="#contact" size="sm">
            {content.cta.startProject}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper/70 text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink lg:hidden"
          aria-label={content.ui.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <MenuIcon size={22} />
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={content.ui.siteMenu}
            className="fixed inset-0 z-[80] flex h-[100dvh] flex-col overflow-hidden bg-ink text-paper lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: easeBrand }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-24 -right-24 h-72 w-72 rounded-[100%_0_100%_0] bg-[linear-gradient(135deg,var(--color-teal-soft),var(--color-teal)_45%,transparent)] opacity-50 blur-[1px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(80%_100%_at_50%_100%,rgba(11,90,85,0.35),transparent_70%)]"
            />

            <div className="relative flex h-[72px] shrink-0 items-center justify-between px-5 sm:px-8">
              <Logo variant="dark" />
              <button
                type="button"
                data-menu-close
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 bg-paper/5 text-paper transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                aria-label={content.ui.closeMenu}
                onClick={() => setOpen(false)}
              >
                <CloseIcon size={22} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-2 pb-8 sm:px-8">
              <nav aria-label={content.ui.mobileNav} className="mt-4">
                <ul>
                  {content.nav.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveId(item.id);
                          setOpen(false);
                        }}
                        aria-current={activeId === item.id ? "location" : undefined}
                        className="group flex items-baseline justify-between border-b border-paper/10 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="text-[10px] font-semibold tracking-[0.2em] text-paper/60">
                            0{index + 1}
                          </span>
                          <span className="font-heading text-[clamp(2rem,9vw,3rem)] leading-none tracking-[-0.03em]">
                            {item.label}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mb-2 h-1.5 w-1.5 rounded-full bg-paper/30 transition-colors duration-300",
                            activeId === item.id && "bg-teal-soft",
                          )}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-10">
                <Button
                  href="#contact"
                  size="lg"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  {content.cta.startProject}
                </Button>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                  <a
                    href={`mailto:${content.email}`}
                    className="link-underline text-sm text-paper/70 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                  >
                    {content.email}
                  </a>

                  <ul className="flex items-center gap-2">
                    {content.socials.map((social) => {
                      const Icon = iconRegistry[social.icon];
                      const isExternal = social.href.startsWith("http");
                      return (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            aria-label={
                              isExternal
                                ? `${social.label} (${content.ui.opensInNewTab})`
                                : social.label
                            }
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                          >
                            <Icon size={19} />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-paper/10 pt-6">
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-paper/60 uppercase">
                    {content.ui.changeLanguage}
                  </span>
                  <LocaleSwitcher
                    locale={locale}
                    label={content.ui.changeLanguage}
                    tone="dark"
                    onNavigate={() => setOpen(false)}
                  />
                </div>

                <p className="mt-6 text-xs tracking-wide text-paper/60">
                  {content.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
