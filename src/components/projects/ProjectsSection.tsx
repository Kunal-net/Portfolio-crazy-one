import Image from "next/image";
import { CloudLayer } from "@/components/animations/CloudLayer";
import { EditorialEyebrow } from "@/components/foundation/EditorialEyebrow";
import { SectionContainer } from "@/components/foundation/SectionContainer";
import { ProjectRow, ProjectTextBlock } from "@/components/projects/ProjectRow";
import { PROJECTS } from "@/data/projects";
import { SITE_IDENTITY } from "@/data/site";

export function ProjectsSection() {
  const [axiomProject, ...remainingProjects] = PROJECTS;

  return (
    <section
      id="projects"
      aria-labelledby="selected-projects-heading"
      className="relative overflow-x-clip pt-4 pb-16 md:pt-8 md:pb-24"
    >
      <SectionContainer className="relative space-y-14 md:space-y-20">
        {/* Band 1: Selected Projects Header (Left) + 01 Axiom Intelligence (Center) + Waterfall Cliff (Right) */}
        <div
          data-parallax-scope
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.82fr_1fr_1.05fr] lg:items-center lg:gap-8"
        >
          <div data-ink-reveal className="relative z-[var(--z-content)] space-y-3.5">
            <EditorialEyebrow text={SITE_IDENTITY.projectsSection.eyebrowJp} />
            <h2
              id="selected-projects-heading"
              className="font-[family-name:var(--font-display)] text-[length:var(--text-section-title)] font-normal leading-[1.03] text-charcoal"
            >
              {SITE_IDENTITY.projectsSection.title}
              <span className="text-sakura-red">.</span>
            </h2>
            <p className="max-w-[18rem] font-[family-name:var(--font-serif)] text-[15px] leading-[1.55] text-charcoal/80">
              {SITE_IDENTITY.projectsSection.subtitle}
            </p>
          </div>

          {axiomProject && (
            <div className="flex justify-start lg:justify-center lg:pt-8">
              <ProjectTextBlock project={axiomProject} />
            </div>
          )}

          {axiomProject && (
            <div className="relative flex justify-end">
              <CloudLayer
                variant="mid"
                direction="left"
                parallaxSpeed={10}
                driftSeconds={30}
                delaySeconds={-12}
                verticalFloatSeconds={14}
                breatheSeconds={16}
                opacityClass="opacity-45"
                className="absolute inset-x-0 bottom-4 z-[var(--z-bg-landscape)]"
              />
              <div
                data-parallax="-8"
                className="relative z-[var(--z-midground-art)] w-[92%] max-w-[460px] lg:-mr-6 lg:w-full"
              >
                <div data-ink-reveal data-reveal-delay="0.08">
                  <Image
                    src={axiomProject.landscapeAsset.primarySrc}
                    alt={axiomProject.landscapeAsset.primaryAlt}
                    width={1134}
                    height={618}
                    style={{ aspectRatio: "1134 / 618" }}
                    className="h-auto w-full select-none object-contain"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Band 2 & 3: 02 Credit Card Fraud Detection & 03 Spaceship Titanic */}
        <div className="space-y-16 md:space-y-24">
          {remainingProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
