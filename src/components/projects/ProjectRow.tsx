import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CloudLayer } from "@/components/animations/CloudLayer";
import { TechPill } from "@/components/foundation/TechPill";
import type { ProjectEntry } from "@/data/projects";

interface ProjectTextBlockProps {
  readonly project: ProjectEntry;
}

export function ProjectTextBlock({ project }: ProjectTextBlockProps) {
  return (
    <div className="relative z-[var(--z-content)] flex items-start gap-4 sm:gap-5">
      {/* Large italic calligraphic project number + diagonal hairline slash */}
      <div className="flex shrink-0 items-center gap-2.5 pt-0.5 sm:gap-3.5" aria-hidden="true">
        <span
          data-ink-reveal
          className="font-[family-name:var(--font-display)] text-[length:var(--text-project-numeral)] italic leading-none text-charcoal/85"
        >
          {project.number}
        </span>
        <svg
          data-slash-draw
          viewBox="0 0 24 60"
          className="h-12 w-5 text-muted-grey/65 sm:h-14 sm:w-6"
          fill="none"
        >
          <line
            x1="22"
            y1="2"
            x2="2"
            y2="58"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Editorial project copy, contribution scope, pills, and direct GitHub arrow */}
      <div className="max-w-[21rem] space-y-2.5">
        <h3
          data-ink-reveal
          data-reveal-delay="0.06"
          className="font-[family-name:var(--font-display)] text-[length:var(--text-project-title)] font-normal leading-[1.15] text-charcoal"
        >
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-link-sweep inline-block transition-colors hover:text-sakura-red"
          >
            {project.title}
            <span className="text-sakura-red">.</span>
          </a>
        </h3>

        <p
          data-ink-reveal
          data-reveal-delay="0.12"
          className="font-[family-name:var(--font-serif)] text-[15px] italic leading-[1.5] text-charcoal/85"
        >
          {project.summary}
        </p>

        <p
          data-ink-reveal
          data-reveal-delay="0.16"
          className="font-[family-name:var(--font-sans)] text-[11.5px] leading-[1.45] text-muted-grey"
        >
          <span className="font-medium text-charcoal/80">Contribution:</span>{" "}
          {project.contributionScope}
        </p>

        <div data-pill-group className="flex flex-wrap items-center gap-2 pt-1.5">
          {project.technologies.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}

          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on ${project.platformName}`}
            className="ml-1 inline-flex h-6 w-6 items-center justify-center text-charcoal transition-transform duration-300 hover:translate-x-0.5 hover:-translate-y-0.5 hover:text-sakura-red"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

interface ProjectRowProps {
  readonly project: ProjectEntry;
}

export function ProjectRow({ project }: ProjectRowProps) {
  const isTextRight = project.alignment === "text-right";
  const isTextLeft = project.alignment === "text-left";

  if (isTextRight) {
    // 02 (Credit Card Fraud Detection): Lakeside house + Mt. Fuji on left; editorial text on right
    return (
      <article
        data-parallax-scope
        className="relative grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-[1.25fr_0.95fr] lg:gap-12 lg:py-10"
      >
        <div className="relative order-2 flex items-end justify-start lg:order-1">
          <CloudLayer
            variant="mid"
            direction="right"
            parallaxSpeed={10}
            driftSeconds={32}
            delaySeconds={-16}
            verticalFloatSeconds={14}
            breatheSeconds={16}
            opacityClass="opacity-45"
            className="absolute inset-x-0 top-0 z-[var(--z-bg-landscape)]"
          />
          {project.landscapeAsset.secondarySrc && (
            <div
              aria-hidden="true"
              data-parallax="14"
              className="pointer-events-none absolute -top-6 right-0 z-[var(--z-bg-landscape)] w-[68%] opacity-85 sm:-top-16 sm:right-2 md:-top-20 md:w-[66%]"
            >
              <div data-ink-reveal>
                <Image
                  src={project.landscapeAsset.secondarySrc}
                  alt={project.landscapeAsset.secondaryAlt ?? ""}
                  width={project.landscapeAsset.secondaryWidth ?? 1443}
                  height={project.landscapeAsset.secondaryHeight ?? 414}
                  style={{
                    aspectRatio: `${project.landscapeAsset.secondaryWidth ?? 1443} / ${project.landscapeAsset.secondaryHeight ?? 414}`,
                  }}
                  className="h-auto w-full select-none object-contain"
                />
              </div>
            </div>
          )}

          <div
            data-parallax="-7"
            className="relative z-[var(--z-midground-art)] w-[92%] max-w-[540px] sm:w-[82%] lg:-ml-8 lg:w-[88%]"
          >
            <div data-ink-reveal data-reveal-delay="0.08">
              <Image
                src={project.landscapeAsset.primarySrc}
                alt={project.landscapeAsset.primaryAlt}
                width={project.landscapeAsset.primaryWidth}
                height={project.landscapeAsset.primaryHeight}
                style={{
                  aspectRatio: `${project.landscapeAsset.primaryWidth} / ${project.landscapeAsset.primaryHeight}`,
                }}
                className="h-auto w-full select-none object-contain"
              />
            </div>
          </div>
        </div>

        <div className="order-1 flex justify-start lg:order-2 lg:justify-center lg:pt-8">
          <ProjectTextBlock project={project} />
        </div>
      </article>
    );
  }

  if (isTextLeft) {
    // 03 (Spaceship Titanic): Editorial text left/center-left; Torii gate + sakura tree on right (Parallax & Reveal separated)
    return (
      <article
        data-parallax-scope
        className="relative grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:py-10"
      >
        <div className="flex justify-start lg:justify-end lg:pr-6">
          <ProjectTextBlock project={project} />
        </div>

        <div className="relative flex items-center justify-end">
          <CloudLayer
            variant="mid"
            direction="left"
            parallaxSpeed={9}
            driftSeconds={29}
            delaySeconds={-10}
            verticalFloatSeconds={14}
            breatheSeconds={16}
            opacityClass="opacity-45"
            className="absolute inset-x-0 bottom-6 z-[var(--z-bg-landscape)]"
          />
          <div
            data-parallax="-8"
            className="relative z-[var(--z-midground-art)] w-[95%] max-w-[520px] lg:-mr-6 lg:w-full"
          >
            <div data-ink-reveal data-reveal-delay="0.08">
              <Image
                src={project.landscapeAsset.primarySrc}
                alt={project.landscapeAsset.primaryAlt}
                width={project.landscapeAsset.primaryWidth}
                height={project.landscapeAsset.primaryHeight}
                style={{
                  aspectRatio: `${project.landscapeAsset.primaryWidth} / ${project.landscapeAsset.primaryHeight}`,
                }}
                className="h-auto w-full select-none object-contain"
              />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return null;
}
