import { Reveal } from "@/components/motion/Reveal";
import { ProjectShowcase } from "@/components/projects/ProjectCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="work" aria-labelledby="work-heading" className="container-ed section-pad">
      <SectionHeader index="02" label="Selected work" />

      <div className="mt-10 flex flex-wrap items-end justify-between gap-6 md:mt-14">
        <h2 id="work-heading" className="text-section max-w-[16ch]">
          Work built to solve real problems.
        </h2>
        {projects.length > 0 ? (
          <ButtonLink href="/projects" variant="secondary">
            All projects
          </ButtonLink>
        ) : null}
      </div>

      {projects.length > 0 ? (
        <div className="mt-16 flex flex-col gap-24 md:mt-20 md:gap-32">
          {projects.map((project, index) => (
            <Reveal key={project.slug}>
              <ProjectShowcase project={project} index={index} />
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal className="mt-12 md:mt-16">
          <div className="border border-rule bg-paper-elevated">
            <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 px-6 text-center md:aspect-[21/9]">
              <p className="text-label text-ink-muted">Project screenshots pending</p>
              <p className="max-w-[40ch] text-sm text-ink-muted">
                Real projects will appear here with genuine screenshots, not mockups or
                sample work.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-[62ch] text-sm text-ink-muted">
            No case studies are published yet. This section is ready for real projects:
            name, role, contribution, stack, links, and screenshots.
          </p>
        </Reveal>
      )}
    </section>
  );
}
