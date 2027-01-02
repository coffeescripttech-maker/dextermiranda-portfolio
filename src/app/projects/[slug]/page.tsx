import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tag } from "lucide-react";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { getProjectBySlug, getProjectSlugs } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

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
      <header className="reveal pb-8 pt-16 sm:pt-24">
        <Link
          href="/projects"
          className="font-mono text-[11px] uppercase tracking-wider text-g500 hover:text-ink"
        >
          ← all projects
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white">
            <Tag aria-hidden="true" size={9} strokeWidth={2} />
            {project.category}
          </span>
          {project.year ? (
            <span className="rounded-full border border-g300 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-g500">
              {project.year}
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 font-pixel text-[26px] leading-tight sm:text-[32px]">
          {project.name}
        </h1>
        <p className="mt-4 max-w-[54ch] text-[14px] leading-relaxed text-g600">
          {project.intro}
        </p>

        <dl className="mt-7 grid gap-4 border-t border-g200 pt-5 text-[13px] sm:grid-cols-2 sm:gap-6">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-g400">Role</dt>
            <dd className="mt-1.5 text-g700">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-g400">
              Contribution
            </dt>
            <dd className="mt-1.5 text-g700">{project.contribution}</dd>
          </div>
        </dl>
      </header>

      <ProjectDetails project={project} />
    </article>
  );
}
