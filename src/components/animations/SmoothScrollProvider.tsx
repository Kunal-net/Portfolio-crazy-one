"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/lib/gsap";

interface SmoothScrollProviderProps {
  readonly children: ReactNode;
}

/**
 * Unified single-loop Lenis + GSAP ScrollTrigger synchronizer.
 * Drives Lenis inside gsap.ticker with lagSmoothing(0) to prevent
 * trigger drift and pin jitter. Disabled automatically under prefers-reduced-motion.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    // Single shared animation loop: GSAP ticker drives Lenis (seconds -> ms)
    const updateLenis = (timeInSeconds: number) => {
      lenis.raf(timeInSeconds * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Route in-page hash links through Lenis so smooth scroll & ScrollTrigger stay synced
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const dest = document.querySelector<HTMLElement>(href);
      if (!dest) return;
      event.preventDefault();
      lenis.scrollTo(dest, { offset: -24 });
    };
    document.addEventListener("click", handleAnchorClick);

    // Single settled ScrollTrigger.refresh once web fonts finish loading
    let cancelled = false;
    let refreshTimer: number | undefined;
    const scheduleRefresh = () => {
      if (cancelled) return;
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        if (!cancelled) {
          lenis.resize();
          ScrollTrigger.refresh();
        }
      }, 120);
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(scheduleRefresh);
    }
    window.addEventListener("load", scheduleRefresh, { once: true });

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        lenis.destroy();
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelled = true;
      window.clearTimeout(refreshTimer);
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("load", scheduleRefresh);
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(updateLenis);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
