import Image from "next/image";

export type CloudDepth = "far" | "mid" | "fore" | "night";

interface CloudLayerProps {
  readonly variant: CloudDepth;
  /** Scroll parallax speed (isolated on outer wrapper; autonomous drift never stops) */
  readonly parallaxSpeed: number;
  readonly parallaxTrigger?: string;
  /** Autonomous horizontal drift direction */
  readonly direction?: "left" | "right";
  /** Duration of one seamless 1600px horizontal drift cycle in seconds */
  readonly driftSeconds?: number;
  /** Negative phase offset so clouds start staggered across the canvas */
  readonly delaySeconds?: number;
  /** Optional gentle vertical mist float duration in seconds */
  readonly verticalFloatSeconds?: number;
  readonly breatheSeconds?: number;
  readonly opacityClass?: string;
  readonly className?: string;
}

const CLOUD_ASSETS: Record<
  CloudDepth,
  { readonly src: string; readonly width: number; readonly height: number }
> = {
  far: { src: "/assets/decorative/cloud-far.webp", width: 1600, height: 280 },
  mid: { src: "/assets/decorative/cloud-mid.webp", width: 1600, height: 300 },
  fore: { src: "/assets/decorative/cloud-fore.webp", width: 1600, height: 240 },
  night: { src: "/assets/decorative/cloud-night.webp", width: 1600, height: 260 },
};

/**
 * Autonomous full-page sumi-e cloud & mist layer.
 * Runs continuously in GPU-composited CSS even when the page is idle, while
 * combining cleanly with GSAP ScrollTrigger parallax on the outer wrapper:
 *  1. Outer div: GSAP ScrollTrigger vertical parallax ONLY
 *  2. Mask wrapper: horizontal clipping + feathered edge dissolve
 *  3. Breathe wrapper: soft opacity modulation
 *  4. Float wrapper: optional gentle vertical drift
 *  5. Drift track: dual identical seamless tiles translating continuously (0 <-> -50%)
 */
export function CloudLayer({
  variant,
  parallaxSpeed,
  parallaxTrigger,
  direction = "left",
  driftSeconds = 42,
  delaySeconds = 0,
  verticalFloatSeconds,
  breatheSeconds = 16,
  opacityClass = "opacity-75",
  className = "",
}: CloudLayerProps) {
  const asset = CLOUD_ASSETS[variant];
  const driftClass = direction === "right" ? "cloud-drift-right" : "cloud-drift-left";

  const driftTrack = (
    <div
      className={`${driftClass} flex w-[200%]`}
      style={{
        animationDuration: `${driftSeconds}s`,
        animationDelay: `${delaySeconds}s`,
      }}
    >
      <div className="w-1/2 shrink-0">
        <Image
          src={asset.src}
          alt=""
          width={asset.width}
          height={asset.height}
          style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
          className="h-auto w-full object-cover"
        />
      </div>
      <div className="w-1/2 shrink-0">
        <Image
          src={asset.src}
          alt=""
          width={asset.width}
          height={asset.height}
          style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );

  return (
    <div
      aria-hidden="true"
      data-parallax={parallaxSpeed}
      data-parallax-trigger={parallaxTrigger}
      className={`pointer-events-none select-none ${className}`}
    >
      <div
        className={`w-full overflow-hidden ${opacityClass}`}
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        }}
      >
        <div
          className="cloud-breathe-layer w-full"
          style={{
            animationDuration: `${breatheSeconds}s`,
            animationDelay: `${delaySeconds * 0.5}s`,
          }}
        >
          {verticalFloatSeconds ? (
            <div
              className="cloud-float-y w-full"
              style={{
                animationDuration: `${verticalFloatSeconds}s`,
                animationDelay: `${delaySeconds * 0.35}s`,
              }}
            >
              {driftTrack}
            </div>
          ) : (
            driftTrack
          )}
        </div>
      </div>
    </div>
  );
}
