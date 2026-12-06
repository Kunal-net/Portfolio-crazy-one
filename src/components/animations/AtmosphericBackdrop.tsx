"use client";

import { FallingPetals } from "@/components/animations/FallingPetals";

interface DocumentCloudBand {
  readonly id: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  /** Document-space vertical position (% of full document height, NOT viewport-fixed) */
  readonly topPercent: string;
  readonly direction: "left" | "right";
  readonly driftSeconds: number;
  readonly delaySeconds: number;
  readonly verticalFloatSeconds: number;
  readonly breatheSeconds: number;
  readonly opacity: number;
}

const DOCUMENT_CLOUD_BANDS: readonly DocumentCloudBand[] = [
  {
    id: "doc-hero-sky",
    src: "/assets/decorative/cloud-far.webp",
    width: 1600,
    height: 280,
    topPercent: "3%",
    direction: "right",
    driftSeconds: 46,
    delaySeconds: -11,
    verticalFloatSeconds: 18,
    breatheSeconds: 20,
    opacity: 0.36,
  },
  {
    id: "doc-hero-about-bridge",
    src: "/assets/decorative/cloud-mid.webp",
    width: 1600,
    height: 300,
    topPercent: "20%",
    direction: "left",
    driftSeconds: 36,
    delaySeconds: -20,
    verticalFloatSeconds: 15,
    breatheSeconds: 17,
    opacity: 0.34,
  },
  {
    id: "doc-about-projects",
    src: "/assets/decorative/cloud-far.webp",
    width: 1600,
    height: 280,
    topPercent: "37%",
    direction: "right",
    driftSeconds: 42,
    delaySeconds: -28,
    verticalFloatSeconds: 16,
    breatheSeconds: 18,
    opacity: 0.34,
  },
  {
    id: "doc-proj1-proj2",
    src: "/assets/decorative/cloud-mid.webp",
    width: 1600,
    height: 300,
    topPercent: "54%",
    direction: "left",
    driftSeconds: 33,
    delaySeconds: -9,
    verticalFloatSeconds: 14,
    breatheSeconds: 16,
    opacity: 0.34,
  },
  {
    id: "doc-proj2-proj3",
    src: "/assets/decorative/cloud-fore.webp",
    width: 1600,
    height: 240,
    topPercent: "69%",
    direction: "right",
    driftSeconds: 28,
    delaySeconds: -17,
    verticalFloatSeconds: 12,
    breatheSeconds: 15,
    opacity: 0.34,
  },
  {
    id: "doc-footer-horizon",
    src: "/assets/decorative/cloud-far.webp",
    width: 1600,
    height: 280,
    topPercent: "82%",
    direction: "left",
    driftSeconds: 40,
    delaySeconds: -24,
    verticalFloatSeconds: 15,
    breatheSeconds: 17,
    opacity: 0.35,
  },
];

/**
 * Persistent document-coordinate atmospheric cloud & petal system.
 * Mounted inside the full-document page container (NO `position: fixed`):
 * clouds and petals live at real document positions across Hero, About,
 * Projects 01-03, and Footer, scroll naturally with the page, and continue
 * drifting/falling autonomously even when scrolling pauses.
 */
export function AtmosphericBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        data-document-clouds
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 6,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {DOCUMENT_CLOUD_BANDS.map((band) => {
          const driftClass =
            band.direction === "right" ? "cloud-drift-right" : "cloud-drift-left";

          return (
            <div
              key={band.id}
              className="absolute inset-x-0"
              style={{
                top: band.topPercent,
                opacity: band.opacity,
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
              }}
            >
              <div
                className="cloud-breathe-layer w-full"
                style={{
                  animationDuration: `${band.breatheSeconds}s`,
                  animationDelay: `${band.delaySeconds * 0.5}s`,
                }}
              >
                <div
                  className="cloud-float-y w-full"
                  style={{
                    animationDuration: `${band.verticalFloatSeconds}s`,
                    animationDelay: `${band.delaySeconds * 0.35}s`,
                  }}
                >
                  <div
                    className={`${driftClass} flex w-[200%]`}
                    style={{
                      animationDuration: `${band.driftSeconds}s`,
                      animationDelay: `${band.delaySeconds}s`,
                    }}
                  >
                    <div className="w-1/2 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={band.src}
                        alt=""
                        width={band.width}
                        height={band.height}
                        decoding="async"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                    <div className="w-1/2 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={band.src}
                        alt=""
                        width={band.width}
                        height={band.height}
                        decoding="async"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <FallingPetals />
    </>
  );
}
