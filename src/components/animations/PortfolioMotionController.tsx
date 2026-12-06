"use client";

import { useRef, type ReactNode } from "react";
import {
  ensureGsapRegistered,
  gsap,
  INK_EASE,
  MOTION_MEDIA,
  ScrollTrigger,
  useGSAP,
} from "@/lib/gsap";

interface PortfolioMotionControllerProps {
  readonly children: ReactNode;
}

/**
 * Central GSAP & ScrollTrigger choreographer scoped to the portfolio root.
 * Strict Layer Isolation Rule:
 *  - [data-parallax] wraps outer containers and owns scroll yPercent ONLY.
 *  - [data-hero-*] / [data-ink-reveal] live on separate inner elements and run ONCE.
 *  - [data-breeze-sway] lives on its own inner wrapper and starts after entrance finishes.
 *  This guarantees zero competing tweens, zero clearProps snaps, and zero post-load flickers.
 */
export function PortfolioMotionController({
  children,
}: PortfolioMotionControllerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      // 1. Entrances, Ink Reveals, Slash Draws, Footer Wash (All Viewports with motion enabled)
      mm.add(MOTION_MEDIA.anyMotion, () => {
        // Set initial GSAP states synchronously BEFORE releasing html.anim-pending
        gsap.set("[data-hero-landscape]", { autoAlpha: 0, y: 18, scale: 1.02 });
        gsap.set("[data-hero-halo]", { autoAlpha: 0, scale: 0.92, rotation: -4 });
        gsap.set("[data-hero-character]", { autoAlpha: 0, y: 22 });
        gsap.set("[data-hero-branch]", { autoAlpha: 0, x: -20, y: -10, rotation: -1.5 });
        gsap.set("[data-hero-text]", { autoAlpha: 0, y: 16 });
        gsap.set("[data-ink-reveal]", { autoAlpha: 0, y: 18, scale: 0.985 });
        gsap.set("[data-slash-draw]", { autoAlpha: 0, scaleY: 0, transformOrigin: "top right" });
        gsap.set("[data-pill-item]", { autoAlpha: 0, y: 8 });

        // Release pre-paint CSS lock cleanly now that GSAP owns initial frames
        document.documentElement.classList.remove("anim-pending");

        // --- Choreographed Hero Entrance (runs strictly ONCE) ---
        const heroTl = gsap.timeline({
          defaults: { ease: INK_EASE },
          onComplete: () => {
            // Start calm perpetual breeze sway only AFTER branch entrance settles
            gsap.to("[data-breeze-sway]", {
              rotation: 0.85,
              y: 2.5,
              duration: 5.2,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              transformOrigin: "top left",
            });
          },
        });

        heroTl
          .to("[data-hero-landscape]", {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            stagger: 0.07,
          })
          .to(
            "[data-hero-halo]",
            {
              autoAlpha: 1,
              scale: 1,
              rotation: 0,
              duration: 1.0,
            },
            0.12
          )
          .to(
            "[data-hero-character]",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
            },
            0.22
          )
          .to(
            "[data-hero-branch]",
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              rotation: 0,
              duration: 0.95,
            },
            0.2
          )
          .to(
            "[data-hero-text]",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.09,
            },
            0.32
          );

        // --- Organic Below-the-Fold Reveals (once: true, never re-hides) ---
        gsap.utils.toArray<HTMLElement>("[data-ink-reveal]").forEach((el) => {
          const delay = Number(el.dataset.revealDelay || 0);
          gsap.to(el, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            delay,
            ease: INK_EASE,
            scrollTrigger: {
              trigger: el,
              start: "top 97%",
              once: true,
            },
          });
        });

        // --- Diagonal Project Hairline Slash Draws ---
        gsap.utils.toArray<HTMLElement>("[data-slash-draw]").forEach((slash) => {
          gsap.to(slash, {
            scaleY: 1,
            autoAlpha: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: slash,
              start: "top 95%",
              once: true,
            },
          });
        });

        // --- Staggered Tech Pills ---
        gsap.utils.toArray<HTMLElement>("[data-pill-group]").forEach((group) => {
          const items = group.querySelectorAll("[data-pill-item]");
          if (!items.length) return;
          gsap.to(items, {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: group,
              start: "top 96%",
              once: true,
            },
          });
        });

        // --- Gradual Warm-Paper to Nocturnal Footer Atmospheric Transition ---
        const footerWash = document.querySelector<HTMLElement>("[data-footer-wash]");
        if (footerWash) {
          gsap.fromTo(
            footerWash,
            { opacity: 0 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#contact",
                start: "top 95%",
                end: "top 25%",
                scrub: true,
              },
            }
          );
        }
      });

      // Helper for dedicated parallax wrappers (never fights entrance/breeze tweens)
      const bindParallax = (amplitudeMultiplier: number) => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((layer) => {
          const rawSpeed = Number(layer.dataset.parallax || 0);
          const speed = rawSpeed * amplitudeMultiplier;
          if (!speed) return;

          const triggerSelector = layer.dataset.parallaxTrigger;
          const isHeroLayer = triggerSelector === "#home";
          const triggerEl = triggerSelector
            ? document.querySelector<HTMLElement>(triggerSelector)
            : layer.closest("section, footer, [data-parallax-scope]") ?? layer;

          if (isHeroLayer) {
            // Hero starts at top=0 on load: anchor start at "top top" so initial offset is 0% (ZERO jump!)
            gsap.fromTo(
              layer,
              { yPercent: 0 },
              {
                yPercent: speed,
                ease: "none",
                scrollTrigger: {
                  trigger: triggerEl,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          } else {
            gsap.fromTo(
              layer,
              { yPercent: -speed * 0.45 },
              {
                yPercent: speed * 0.55,
                ease: "none",
                scrollTrigger: {
                  trigger: triggerEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });
      };

      // 2. Full Multi-Layer Scroll Parallax (Desktop >= 1024px)
      mm.add(MOTION_MEDIA.desktop, () => {
        bindParallax(1);
      });

      // 3. Reduced-Amplitude Parallax (Tablet 768px - 1023px)
      mm.add(MOTION_MEDIA.tablet, () => {
        bindParallax(0.5);
      });

      // Ensure ScrollTrigger coordinates match current layout cleanly
      ScrollTrigger.refresh();

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return <div ref={containerRef}>{children}</div>;
}
