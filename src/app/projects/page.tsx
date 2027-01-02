import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { PageIntro } from "@/components/ui/PageIntro";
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
      <PageIntro
        title="projects"
        lead="Web applications, tools, and websites I have designed and built. Each case study covers the problem, the decisions, and what I learned."
      />

      <section aria-label="Project gallery" className="reveal d2 pb-16">
        {projects.length > 0 ? (
          <ProjectGrid projects={projects} />
        ) : (
          <div className="rounded-2xl border border-g200 bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-g400">
              Projects pending
            </p>
            <p className="mt-2 max-w-[56ch] text-[13px] leading-relaxed text-g500">
              Real projects will appear here with genuine screenshots, not mockups or
              sample work. Each case study will include the problem, objectives, role,
              stack, technical decisions, features, challenges, and verified outcomes.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
