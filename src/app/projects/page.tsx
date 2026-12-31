import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected software projects and case studies by Dexter Miranda. Real work with screenshots, technical decisions, and verified outcomes.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <PageHeader
        label="Projects"
        title="Selected work and case studies."
        lead="Each project tells the story behind the build: the problem, the decisions, and what changed."
      />

      <section aria-label="Project gallery" className="container-ed pb-24 md:pb-32">
        {projects.length > 0 ? (
          <ProjectGrid projects={projects} />
        ) : (
          <Reveal>
            <div className="border border-rule bg-paper-elevated">
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 px-6 text-center md:aspect-[21/9]">
                <p className="text-label text-ink-muted">Projects pending</p>
                <p className="max-w-[40ch] text-sm text-ink-muted">
                  Real projects will appear here with genuine screenshots, not mockups or
                  sample work.
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-[62ch] text-sm text-ink-muted">
              No case studies are published yet. Each one will include the problem,
              objectives, role, stack, technical decisions, features, challenges, and
              verified outcomes.
            </p>
          </Reveal>
        )}
      </section>
    </>
  );
}
