import { Reveal } from "@/components/motion/Reveal";
import { ProjectShowcase } from "@/components/projects/ProjectCard";
import type { Project } from "@/types";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-col gap-24 md:gap-32">
      {projects.map((project, index) => (
        <Reveal key={project.slug}>
          <ProjectShowcase project={project} index={index} />
        </Reveal>
      ))}
    </div>
  );
}
