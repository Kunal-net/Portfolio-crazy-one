import Image from "next/image";
import { ArrowUpRight, FileText, GraduationCap, MapPin } from "lucide-react";
import { CloudLayer } from "@/components/animations/CloudLayer";
import { SectionContainer } from "@/components/foundation/SectionContainer";
import { CORE_SKILLS, RESUME_URL, SITE_IDENTITY } from "@/data/site";

export function AboutSection() {
  return (
    <div id="about" data-parallax-scope className="relative overflow-x-clip pt-12 pb-20 md:pt-16 md:pb-28">
      {/* Delicate left-edge cherry blossom twig (Parallax -> Breeze isolated) */}
      <div
        aria-hidden="true"
        data-parallax="-10"
        data-parallax-trigger="#about"
        className="pointer-events-none absolute -top-5 -left-10 z-[var(--z-foreground-art)] hidden w-[190px] opacity-90 sm:block md:-top-7 md:-left-8 md:w-[230px]"
      >
        <div data-breeze-sway>
          <Image
            src="/assets/botanical/cherry-branch-about.webp"
            alt=""
            width={795}
            height={351}
            style={{ aspectRatio: "795 / 351" }}
            className="h-auto w-full select-none object-contain"
          />
        </div>
      </div>

      {/* Three-column editorial About band */}
      <SectionContainer className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.72fr_1.45fr_auto_0.95fr] md:items-start md:gap-10">
          {/* Left: Heading + sakura rule */}
          <div data-ink-reveal className="flex items-center gap-4 pt-1">
            <h2 className="font-[family-name:var(--font-display)] text-[length:var(--text-section-title)] font-normal leading-none text-charcoal">
              {SITE_IDENTITY.about.title}
            </h2>
            <span className="sakura-rule" aria-hidden="true" />
          </div>

          {/* Center: Exact concise bio from approved mockup */}
          <div data-ink-reveal data-reveal-delay="0.08" className="space-y-4">
            <p className="max-w-[var(--prose-measure)] font-[family-name:var(--font-serif)] text-[length:var(--text-body)] leading-[1.68] text-charcoal/90">
              {SITE_IDENTITY.about.bio}
            </p>

            {/* Integrated, restrained editorial technologies line (no progress bars or badges) */}
            <dl className="flex flex-col gap-1 pt-1 font-[family-name:var(--font-sans)] text-[12px] text-muted-grey sm:flex-row sm:flex-wrap sm:gap-x-6">
              {CORE_SKILLS.map((group) => (
                <div key={group.group} className="flex flex-wrap items-baseline gap-1.5">
                  <dt className="font-medium text-charcoal/80">{group.group}:</dt>
                  <dd>{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Vertical hairline separator on desktop */}
          <div
            aria-hidden="true"
            className="hidden w-px self-stretch bg-[var(--border-hairline)] md:block"
          />

          {/* Right: Education & location metadata */}
          <div
            data-ink-reveal
            data-reveal-delay="0.16"
            className="space-y-3.5 border-t border-[var(--border-hairline-subtle)] pt-5 md:border-t-0 md:pt-1"
          >
            <div className="flex items-start gap-3 text-charcoal/90">
              <GraduationCap
                className="mt-0.5 h-4 w-4 shrink-0 text-charcoal/80"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div className="text-[14px] leading-snug">
                <p className="font-[family-name:var(--font-serif)] font-medium text-charcoal">
                  {SITE_IDENTITY.about.education.degree}
                </p>
                <p className="font-[family-name:var(--font-serif)] text-[13px] italic text-muted-grey">
                  {SITE_IDENTITY.about.education.institution}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-charcoal/90">
              <MapPin
                className="h-4 w-4 shrink-0 text-charcoal/80"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-serif)] text-[14px] text-charcoal">
                {SITE_IDENTITY.about.location}
              </p>
            </div>

            <div className="flex items-center gap-3 text-charcoal/90">
              <FileText
                className="h-4 w-4 shrink-0 text-charcoal/80"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-link-sweep group inline-flex items-center gap-1 font-[family-name:var(--font-serif)] text-[14px] text-charcoal transition-colors hover:text-sakura-red"
              >
                <span>View Resume</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* Atmospheric mountain & bidirectional drifting mist bridge between About and Selected Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto mt-10 flex max-w-[var(--container-max)] items-end justify-between opacity-75 md:mt-14"
      >
        <CloudLayer
          variant="mid"
          direction="right"
          parallaxSpeed={12}
          parallaxTrigger="#about"
          driftSeconds={32}
          delaySeconds={-11}
          verticalFloatSeconds={14}
          breatheSeconds={16}
          opacityClass="opacity-45"
          className="absolute inset-x-0 bottom-6 z-[var(--z-bg-landscape)]"
        />
        <div
          data-parallax="-6"
          data-parallax-trigger="#about"
          className="-ml-10 w-[60%] max-w-[540px]"
        >
          <Image
            src="/assets/landscapes/mountains-ridge.webp"
            alt=""
            width={1338}
            height={408}
            style={{ aspectRatio: "1338 / 408" }}
            className="h-auto w-full object-contain opacity-65"
          />
        </div>
        <div
          data-parallax="10"
          data-parallax-trigger="#about"
          className="hidden w-[48%] max-w-[560px] md:block"
        >
          <Image
            src="/assets/landscapes/mountains-far.webp"
            alt=""
            width={1149}
            height={273}
            style={{ aspectRatio: "1149 / 273" }}
            className="h-auto w-full object-contain opacity-60"
          />
        </div>
      </div>
    </div>
  );
}
