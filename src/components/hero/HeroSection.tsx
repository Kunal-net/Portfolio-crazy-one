import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CloudLayer } from "@/components/animations/CloudLayer";
import { EditorialEyebrow } from "@/components/foundation/EditorialEyebrow";
import { SITE_IDENTITY } from "@/data/site";

export function HeroSection() {
  return (
    <section
      id="home"
      data-parallax-scope
      className="relative overflow-x-clip pt-4 pb-16 sm:pt-8 md:min-h-[680px] md:pt-12 md:pb-24 lg:min-h-[760px]"
    >
      {/* Top-left overhanging cherry blossom branch (Parallax -> Entrance -> Breeze isolated) */}
      <div
        aria-hidden="true"
        data-parallax="-8"
        data-parallax-trigger="#home"
        className="pointer-events-none absolute -top-12 -left-6 z-[var(--z-foreground-art)] w-[250px] sm:w-[340px] md:-top-16 md:-left-4 md:w-[460px] lg:w-[540px]"
      >
        <div data-hero-branch>
          <div data-breeze-sway>
            <Image
              src="/assets/botanical/cherry-branch-hero.webp"
              alt=""
              width={1569}
              height={816}
              priority
              style={{ aspectRatio: "1569 / 816" }}
              className="h-auto w-full select-none object-contain"
            />
          </div>
        </div>
      </div>

      {/* Far and mid-ground layered sumi-e mountains spanning the lower Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 z-[var(--z-bg-landscape)] flex justify-between opacity-70 md:bottom-8"
      >
        <div
          data-parallax="14"
          data-parallax-trigger="#home"
          className="w-[65%] max-w-[780px]"
        >
          <div data-hero-landscape>
            <Image
              src="/assets/landscapes/mountains-far.webp"
              alt=""
              width={1149}
              height={273}
              priority
              style={{ aspectRatio: "1149 / 273" }}
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
        <div
          data-parallax="9"
          data-parallax-trigger="#home"
          className="hidden w-[60%] max-w-[820px] md:block"
        >
          <div data-hero-landscape>
            <Image
              src="/assets/landscapes/mountains-mid.webp"
              alt=""
              width={1935}
              height={387}
              priority
              style={{ aspectRatio: "1935 / 387" }}
              className="h-auto w-full object-contain opacity-80"
            />
          </div>
        </div>
      </div>

      {/* Gentle far mist drifting smoothly behind sun & pagoda */}
      <CloudLayer
        variant="far"
        direction="right"
        parallaxSpeed={15}
        parallaxTrigger="#home"
        driftSeconds={40}
        delaySeconds={-10}
        verticalFloatSeconds={16}
        breatheSeconds={18}
        opacityClass="opacity-50"
        className="absolute inset-x-0 bottom-[135px] z-[var(--z-bg-landscape)] md:bottom-[175px]"
      />

      {/* Red textured sun rising behind mid-ground pagoda hill */}
      <div
        aria-hidden="true"
        data-parallax="20"
        data-parallax-trigger="#home"
        className="pointer-events-none absolute bottom-[120px] left-[36%] z-[var(--z-midground-art)] hidden w-[150px] -translate-x-1/2 sm:block md:bottom-[145px] md:left-[43%] md:w-[190px]"
      >
        <div data-hero-landscape>
          <Image
            src="/assets/decorative/red-sun.webp"
            alt=""
            width={564}
            height={399}
            priority
            style={{ aspectRatio: "564 / 399" }}
            className="h-auto w-full object-contain opacity-90"
          />
        </div>
      </div>

      {/* Pagoda perched on mid-ground hill below sun */}
      <div
        aria-hidden="true"
        data-parallax="11"
        data-parallax-trigger="#home"
        className="pointer-events-none absolute bottom-[38px] left-[28%] z-[var(--z-midground-art)] hidden w-[260px] -translate-x-1/2 sm:block md:bottom-[44px] md:left-[38%] md:w-[340px]"
      >
        <div data-hero-landscape>
          <Image
            src="/assets/landscapes/pagoda.webp"
            alt=""
            width={1194}
            height={471}
            priority
            style={{ aspectRatio: "1194 / 471" }}
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Foreground mist & sweeping dark ink ridge anchoring portrait bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[var(--z-foreground-art)]"
      >
        <div
          data-parallax="-5"
          data-parallax-trigger="#home"
          className="relative mx-auto flex max-w-[var(--container-max)] justify-end"
        >
          <div data-hero-landscape className="w-[92%] max-w-[780px] md:w-[62%]">
            <Image
              src="/assets/decorative/brush-hill.webp"
              alt=""
              width={1278}
              height={384}
              priority
              style={{
                aspectRatio: "1278 / 384",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 99%)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 99%)",
              }}
              className="h-auto w-full translate-y-4 object-contain opacity-95"
            />
          </div>
        </div>
        <div
          data-parallax="-3"
          data-parallax-trigger="#home"
          className="absolute bottom-0 left-0 w-[65%] max-w-[680px] translate-y-4"
        >
          <Image
            src="/assets/decorative/mist-clouds.webp"
            alt=""
            width={1245}
            height={234}
            style={{
              aspectRatio: "1245 / 234",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
            }}
            className="h-auto w-full object-contain opacity-80"
          />
        </div>
      </div>

      {/* Main Hero Grid: Left Editorial Typography + Right Layered Portrait */}
      <div className="relative mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-center gap-10 px-[var(--gutter-x)] pt-16 sm:pt-20 md:grid-cols-[1.05fr_0.95fr] md:gap-6 md:pt-8 lg:pt-10">
        {/* Left Editorial Block */}
        <div className="relative z-[var(--z-content)] space-y-5 md:pb-24">
          <div data-hero-text>
            <EditorialEyebrow text={SITE_IDENTITY.heroEyebrowJp} />
          </div>

          <h1
            data-hero-text
            className="font-[family-name:var(--font-display)] text-[length:var(--text-hero-display)] font-medium leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-charcoal"
          >
            {SITE_IDENTITY.heroHeadline}
            <span className="text-sakura-red">{SITE_IDENTITY.brandAccentDot}</span>
          </h1>

          <p
            data-hero-text
            className="max-w-[26rem] font-[family-name:var(--font-serif)] text-[length:var(--text-subheadline)] italic leading-[1.45] text-charcoal/90"
          >
            {SITE_IDENTITY.heroSubheadline}
          </p>

          <div data-hero-text className="flex flex-wrap items-center gap-6 pt-3 sm:gap-8">
            <a
              href={SITE_IDENTITY.heroPrimaryCta.href}
              className="ink-sweep-cta group inline-flex items-center gap-2 rounded-[var(--radius-cta)] bg-ink-black px-5 py-2.5 font-[family-name:var(--font-sans)] text-[13px] font-medium tracking-[0.01em] text-washi transition-colors"
            >
              <span>{SITE_IDENTITY.heroPrimaryCta.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_IDENTITY.heroSecondaryCta.href}
              className="ink-link-sweep group inline-flex items-center gap-1.5 font-[family-name:var(--font-serif)] text-[15px] text-charcoal underline decoration-charcoal/65 underline-offset-[5px] transition-colors hover:text-sakura-red hover:decoration-sakura-red"
            >
              <span>{SITE_IDENTITY.heroSecondaryCta.label}</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right Character Composition (Parallax wrapper -> Entrance wrapper) */}
        <div className="relative mx-auto flex w-full max-w-[430px] items-end justify-center md:max-w-[520px] md:justify-end">
          {/* Circular Sumi-e Enso Halo */}
          <div
            aria-hidden="true"
            data-parallax="12"
            data-parallax-trigger="#home"
            className="pointer-events-none absolute top-[2%] left-1/2 z-[var(--z-character-halo)] w-[80%] -translate-x-1/2 md:left-auto md:right-[6%] md:w-[82%] md:translate-x-0"
          >
            <div data-hero-halo>
              <Image
                src="/assets/character/halo-circle.webp"
                alt=""
                width={942}
                height={912}
                priority
                style={{ aspectRatio: "942 / 912" }}
                className="h-auto w-full select-none object-contain opacity-90"
              />
            </div>
          </div>

          {/* Kunal Character Illustration */}
          <div
            data-parallax="5"
            data-parallax-trigger="#home"
            className="relative z-[var(--z-character)] w-[88%] pt-4 md:w-[94%] md:translate-y-4"
          >
            <div data-hero-character>
              <Image
                src="/assets/character/character.webp"
                alt="Sumi-e anime-inspired portrait of Kunal wearing rectangular glasses, subtle moustache, and traditional Japanese haori with katana"
                width={1218}
                height={1014}
                priority
                className="h-auto w-full select-none object-contain"
                style={{
                  aspectRatio: "1218 / 1014",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 99%)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 99%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
