"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

import { registerLenis, scrollToSection } from "@/lib/lenis";

export function SmoothScroll() {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const setup = () => {
      if (motionQuery.matches || lenis) return;
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.2,
        autoRaf: true,
      });
      registerLenis(lenis);
    };

    const teardown = () => {
      registerLenis(null);
      lenis?.destroy();
      lenis = null;
    };

    const syncMotionPreference = () => {
      teardown();
      setup();
    };

    const handleAnchorClick = (event: MouseEvent) => {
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

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      if (!id || !document.getElementById(id)) return;

      event.preventDefault();
      scrollToSection(id);
      window.history.pushState(null, "", href);
    };

    setup();
    motionQuery.addEventListener("change", syncMotionPreference);
    document.addEventListener("click", handleAnchorClick);

    if (window.location.hash) {
      window.requestAnimationFrame(() =>
        scrollToSection(window.location.hash.slice(1)),
      );
    }

    return () => {
      motionQuery.removeEventListener("change", syncMotionPreference);
      document.removeEventListener("click", handleAnchorClick);
      teardown();
    };
  }, []);

  return null;
}
