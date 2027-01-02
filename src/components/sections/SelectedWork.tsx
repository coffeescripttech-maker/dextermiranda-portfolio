import Link from "next/link";
import { ProjectDeck } from "@/components/projects/ProjectDeck";
import { getFeaturedProjects } from "@/data/projects";

export function SelectedWork() {
  const projects = getFeaturedProjects();

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-14">
      <div className="mb-8 flex items-baseline justify-between">
        <h2 id="work-heading" className="font-pixel text-sm text-g400">
          01 — selected work
        </h2>
        {projects.length > 0 ? (
          <Link
            href="/projects"
            className="font-mono text-[11px] uppercase tracking-wider text-g500 hover:text-ink"
          >
            all projects →
          </Link>
        ) : null}
      </div>

      {projects.length > 0 ? (
        <div className="reveal d3" data-guide="featured">
          <ProjectDeck projects={projects} />
        </div>
      ) : (
        <div className="rounded-2xl border border-g200 bg-white p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-g400">
            Project screenshots pending
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-g500">
            Real projects will appear here with genuine screenshots, not mockups or
            sample work.
          </p>
        </div>
      )}
    </section>
  );
}
