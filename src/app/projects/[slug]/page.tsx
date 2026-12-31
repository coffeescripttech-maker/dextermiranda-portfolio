import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { getProjectBySlug, getProjectSlugs } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { displayUrl } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const slugs = getProjectSlugs();
  // Cache Components needs at least one param at build time. The sentinel
  // renders the 404 page until the first real project is published.
  return slugs.length > 0
    ? slugs.map((slug) => ({ slug }))
    : [{ slug: "no-projects-yet" }];
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return pageMetadata({
    title: `${project.name} — Case study`,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.caseStudy) notFound();

  return (
    <article>
      <header className="container-ed pb-14 pt-10 md:pb-20 md:pt-16">
        <p className="text-label flex items-center gap-3 border-t border-rule pt-5">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {project.category}
          {project.year ? <span className="text-ink-muted">/ {project.year}</span> : null}
        </p>

        <h1 className="text-title mt-14 max-w-[18ch] md:mt-20">{project.name}</h1>
        <p className="text-lead mt-8 text-ink-muted">{project.intro}</p>

        <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-rule pt-6 text-sm sm:grid-cols-3 md:mt-16">
          <div>
            <dt className="text-label text-ink-muted">Role</dt>
            <dd className="mt-2">{project.role}</dd>
          </div>
          <div>
            <dt className="text-label text-ink-muted">Contribution</dt>
            <dd className="mt-2">{project.contribution}</dd>
          </div>
          <div>
            <dt className="text-label text-ink-muted">Stack</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[2px] bg-accent-soft px-2 py-1 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Live demo — {displayUrl(project.liveUrl)}
              <ExternalLink aria-hidden="true" size={14} strokeWidth={1.5} />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              <GithubIcon size={14} />
              Source code
            </a>
          ) : null}
          <Link
            href="/projects"
            className="text-ink-muted underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            All projects
          </Link>
        </div>
      </header>

      <Reveal>
        <ProjectDetails project={project} />
      </Reveal>
    </article>
  );
}
