"use client";

import { useEffect, useRef } from "react";
import { PETAL_ASSETS } from "@/data/assets";
import { prefersReducedMotion } from "@/lib/gsap";

interface DocumentPetal {
  el: HTMLImageElement;
  docX: number;
  docY: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  flipPhase: number;
  flipSpeed: number;
  targetAlpha: number;
  life: number;
  isHiddenOutOfView: boolean;
}

function getPerViewportCount(width: number): number {
  if (width >= 1024) return 22;
  if (width >= 768) return 14;
  return 8;
}

/**
 * Document-coordinate sakura petal particle system.
 * Positioned as `absolute inset-0` inside the full-document page container
 * (NOT viewport-fixed): every petal moves in document space (docX, docY),
 * scrolls natively out of view as the user scrolls past, and continues
 * falling autonomously when scrolling pauses.
 */
export function FallingPetals() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) {
      return;
    }

    let disposed = false;
    let rafId = 0;
    let docWidth = Math.max(container.clientWidth, window.innerWidth);
    let docHeight = Math.max(container.clientHeight, document.documentElement.scrollHeight, window.innerHeight);
    let lastTime = performance.now();

    const particles: DocumentPetal[] = [];

    const createPetalElement = (spriteIdx: number, size: number): HTMLImageElement => {
      const img = document.createElement("img");
      img.src = PETAL_ASSETS[spriteIdx % PETAL_ASSETS.length];
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      img.setAttribute("aria-hidden", "true");
      img.style.position = "absolute";
      img.style.top = "0px";
      img.style.left = "0px";
      img.style.width = `${size.toFixed(1)}px`;
      img.style.height = "auto";
      img.style.pointerEvents = "none";
      img.style.userSelect = "none";
      img.style.willChange = "transform, opacity";
      img.style.opacity = "0";
      return img;
    };

    const initParticleData = (initialYFraction?: number): Omit<DocumentPetal, "el" | "isHiddenOutOfView"> => {
      const depth = 0.75 + Math.random() * 0.62;
      const dir = Math.random() < 0.7 ? -1 : 1;
      const size = (20 + Math.random() * 13) * depth;

      return {
        docX: Math.random() * docWidth,
        docY:
          initialYFraction !== undefined
            ? initialYFraction * docHeight
            : -24 - Math.random() * 48,
        vx: dir * (10 + Math.random() * 18) * depth,
        vy: (28 + Math.random() * 26) * depth,
        size,
        rotation: Math.random() * 360,
        vr: (Math.random() - 0.5) * 70,
        swayAmp: 16 + Math.random() * 20,
        swayFreq: 0.65 + Math.random() * 0.65,
        swayPhase: Math.random() * Math.PI * 2,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.9 + Math.random() * 1.1,
        targetAlpha: Math.min(0.92, 0.58 + depth * 0.26),
        life: initialYFraction !== undefined ? 0.6 : 0,
      };
    };

    const syncPoolCount = () => {
      const screens = Math.max(1, docHeight / Math.max(700, window.innerHeight));
      const targetTotal = Math.min(96, Math.round(getPerViewportCount(window.innerWidth) * screens));

      while (particles.length < targetTotal) {
        const idx = particles.length;
        const fraction = idx / Math.max(1, targetTotal);
        // Jitter evenly across all vertical bands from Hero to Footer
        const yFrac = Math.min(0.99, Math.max(0.0, fraction + (Math.random() - 0.5) * (1 / targetTotal)));
        const data = initParticleData(yFrac);
        const el = createPetalElement(idx, data.size);
        container.appendChild(el);
        particles.push({ ...data, el, isHiddenOutOfView: true });
      }

      while (particles.length > targetTotal) {
        const removed = particles.pop();
        removed?.el.remove();
      }
    };

    syncPoolCount();

    const updateBounds = () => {
      const nextW = Math.max(container.clientWidth, window.innerWidth);
      const nextH = Math.max(
        container.clientHeight,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      if (nextH !== docHeight && nextH > 0) {
        const ratio = nextH / Math.max(1, docHeight);
        for (const p of particles) {
          p.docY *= ratio;
        }
      }
      if (nextW !== docWidth && nextW > 0) {
        const ratioX = nextW / Math.max(1, docWidth);
        for (const p of particles) {
          p.docX *= ratioX;
        }
      }
      docWidth = nextW;
      docHeight = nextH;
      syncPoolCount();
    };

    const resizeObserver = new ResizeObserver(updateBounds);
    resizeObserver.observe(container);
    window.addEventListener("resize", updateBounds, { passive: true });

    const frame = (now: number) => {
      if (disposed) return;

      const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!document.hidden) {
        const viewTop = window.scrollY - 180;
        const viewBottom = window.scrollY + window.innerHeight + 180;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.life += dt;
          p.swayPhase += p.swayFreq * dt;
          p.flipPhase += p.flipSpeed * dt;
          p.rotation += p.vr * dt;

          const swayX = Math.sin(p.swayPhase) * p.swayAmp * dt;
          p.docX += p.vx * dt + swayX;
          p.docY += p.vy * dt;

          // Wrap seamlessly in document coordinates
          if (p.docX < -48) {
            p.docX = docWidth + 32;
          } else if (p.docX > docWidth + 48) {
            p.docX = -32;
          }

          if (p.docY > docHeight + 36) {
            p.docY = -36 - Math.random() * 28;
            p.docX = Math.random() * docWidth;
            p.life = 0;
          }

          const isVisibleInWindow = p.docY >= viewTop && p.docY <= viewBottom;
          if (!isVisibleInWindow) {
            if (!p.isHiddenOutOfView) {
              p.el.style.opacity = "0";
              p.isHiddenOutOfView = true;
            }
            continue;
          }

          p.isHiddenOutOfView = false;
          const birthFade = Math.min(1, p.life / 0.45);
          const bottomFade =
            p.docY > docHeight - 60 ? Math.max(0, 1 - (p.docY - (docHeight - 60)) / 90) : 1;
          const alpha = p.targetAlpha * birthFade * bottomFade;
          const flutterY = 0.58 + 0.42 * Math.abs(Math.cos(p.flipPhase));

          p.el.style.opacity = alpha.toFixed(3);
          p.el.style.transform = `translate3d(${p.docX.toFixed(1)}px, ${p.docY.toFixed(1)}px, 0) rotate(${p.rotation.toFixed(1)}deg) scaleY(${flutterY.toFixed(3)})`;
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    const onVisibility = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateBounds);
      document.removeEventListener("visibilitychange", onVisibility);
      container.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-document-petals
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 38,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    />
  );
}
