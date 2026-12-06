import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CloudLayer } from "@/components/animations/CloudLayer";
import { BrandSocialIcon } from "@/components/foundation/BrandSocialIcon";
import { EditorialEyebrow } from "@/components/foundation/EditorialEyebrow";
import { SITE_IDENTITY, SOCIAL_LINKS } from "@/data/site";

export function FooterSection() {
  return (
    <footer
      id="contact"
      data-parallax-scope
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip pt-20 sm:pt-28 md:pt-36"
    >
      {/* Gradual warm-paper-to-twilight tonal wash driven by scroll progress */}
      <div
        aria-hidden="true"
        data-footer-wash
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 z-0 opacity-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(248,241,232,0) 0%, rgba(230,216,204,0.45) 35%, rgba(43,43,43,0.28) 70%, rgba(17,16,16,0.92) 100%)",
        }}
      />

      {/* Horizon Transition Zone: Seated figure gazing at full moon on left + soft misty mountain */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto max-w-[var(--container-max)]"
      >
        <div
          data-parallax="9"
          data-parallax-trigger="#contact"
          className="relative z-[36] w-[88%] max-w-[560px] sm:w-[68%] md:-ml-4 md:w-[54%]"
        >
          <div data-ink-reveal>
            <Image
              src="/assets/landscapes/moon-scene.webp"
              alt=""
              width={1398}
              height={423}
              style={{
                aspectRatio: "1398 / 423",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
              }}
              className="h-auto w-full -translate-y-6 select-none object-contain sm:-translate-y-8 md:-translate-y-10"
            />
          </div>
        </div>

        {/* Subtle misty clouds drifting behind the moonlit horizon */}
        <CloudLayer
          variant="mid"
          direction="right"
          parallaxSpeed={12}
          parallaxTrigger="#contact"
          driftSeconds={34}
          delaySeconds={-14}
          verticalFloatSeconds={15}
          breatheSeconds={17}
          opacityClass="opacity-45"
          className="absolute inset-x-0 bottom-4 z-[var(--z-bg-landscape)]"
        />
        <div
          data-parallax="14"
          data-parallax-trigger="#contact"
          className="pointer-events-none absolute right-0 bottom-0 z-[var(--z-bg-landscape)] hidden w-[55%] opacity-45 md:block"
        >
          <Image
            src="/assets/landscapes/mountains-far.webp"
            alt=""
            width={1149}
            height={273}
            style={{ aspectRatio: "1149 / 273" }}
            className="h-auto w-full select-none object-contain"
          />
        </div>
      </div>

      {/* Wide dark charcoal-to-ink ridge forming the nocturnal Contact/Footer canvas (no stacking context trap so z-[40] text stays above z-[38] petals) */}
      <div className="relative bg-ink-black text-washi">
        {/* Feathered sumi-e hill crest overlapping the warm paper above */}
        <div
          aria-hidden="true"
          data-parallax="-4"
          data-parallax-trigger="#contact"
          className="pointer-events-none absolute -top-24 inset-x-0 z-[var(--z-foreground-art)] overflow-hidden sm:-top-32 md:-top-40"
        >
          <Image
            src="/assets/landscapes/footer-ridge.webp"
            alt=""
            width={2400}
            height={540}
            style={{ aspectRatio: "2400 / 540" }}
            className="h-auto w-full min-w-[960px] select-none object-cover object-top"
          />
        </div>

        {/* Distant dark pagoda silhouette nestled on lower-right misty ridge */}
        <div
          aria-hidden="true"
          data-parallax="6"
          data-parallax-trigger="#contact"
          className="pointer-events-none absolute right-0 bottom-0 z-[var(--z-foreground-art)] hidden w-[260px] opacity-35 sm:block md:w-[320px]"
        >
          <Image
            src="/assets/landscapes/pagoda.webp"
            alt=""
            width={1194}
            height={471}
            style={{ aspectRatio: "1194 / 471" }}
            className="h-auto w-full select-none object-contain brightness-75 contrast-125"
          />
        </div>

        {/* Subtle pale mist drifting slowly across the moonlit nocturnal ridge */}
        <CloudLayer
          variant="night"
          direction="right"
          parallaxSpeed={-4}
          parallaxTrigger="#contact"
          driftSeconds={29}
          delaySeconds={-11}
          verticalFloatSeconds={14}
          breatheSeconds={16}
          opacityClass="opacity-50"
          className="absolute inset-x-0 -top-8 z-[36]"
        />

        {/* Subtle resting sakura petals on dark ink ground (echoing D.A.D. final frame) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[36]">
          <Image
            src="/assets/botanical/petal-1.webp"
            alt=""
            width={174}
            height={108}
            className="absolute top-[18%] left-[10%] hidden w-6 opacity-75 sm:block"
          />
          <Image
            src="/assets/botanical/petal-4.webp"
            alt=""
            width={141}
            height={72}
            className="absolute bottom-[24%] right-[14%] hidden w-5 opacity-70 sm:block"
          />
        </div>

        {/* Centered Closing Headline & Approved Contact Links (above z-[38] petals) */}
        <div className="relative z-[var(--z-content)] mx-auto flex max-w-[var(--container-max)] flex-col items-center px-[var(--gutter-x)] pt-8 pb-16 text-center sm:pt-10 sm:pb-20 md:pt-12 md:pb-24">
          <div data-ink-reveal>
            <EditorialEyebrow
              text={SITE_IDENTITY.contactSection.eyebrowJp}
              variant="centered"
              className="mb-4"
            />
          </div>

          <h2
            id="contact-heading"
            data-ink-reveal
            data-reveal-delay="0.08"
            className="font-[family-name:var(--font-display)] text-[length:var(--text-footer-headline)] font-normal leading-[1.12] text-washi"
          >
            {SITE_IDENTITY.contactSection.headline}
            <span className="text-sakura-red">.</span>
          </h2>

          <nav
            aria-label="Contact links"
            data-ink-reveal
            data-reveal-delay="0.16"
            className="mt-8 sm:mt-10"
          >
            <ul className="flex flex-wrap items-center justify-center gap-7 sm:gap-12">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="ink-link-sweep group inline-flex items-center gap-2 font-[family-name:var(--font-serif)] text-[15px] text-parchment transition-colors hover:text-sakura-red"
                  >
                    <BrandSocialIcon name={link.label} className="h-4 w-4" />
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
