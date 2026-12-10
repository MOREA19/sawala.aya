import type Lenis from "lenis";

const NAV_OFFSET = 88;

let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function stopLenis() {
  instance?.stop();
}

export function startLenis() {
  instance?.start();
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (instance) {
    instance.scrollTo(target, {
      offset: -NAV_OFFSET,
      duration: prefersReducedMotion ? 0 : 1.1,
      force: true,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
}

export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) return;
  scrollToSection(id);
}
