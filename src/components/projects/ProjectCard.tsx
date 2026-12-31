import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectShowcaseProps {
  project: Project;
  index: number;
}

/**
 * Large editorial project showcase. Shows the first screenshot, then a meta
 * block with role, contribution, stack, and links. Alternates alignment.
 */
export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const reversed = index % 2 === 1;
  const shot = project.screenshots[0];
  const number = String(index + 1).padStart(2, "0");
  const caseHref = `/projects/${project.slug}`;

  return (
    <article className="grid gap-8 md:grid-cols-12 md:gap-x-8 md:gap-y-10">
      <div
        className={cn(
          "md:row-start-1",
          reversed ? "md:col-span-10 md:col-start-3" : "md:col-span-11 md:col-start-1",
        )}
      >
        <Link
          href={caseHref}
          className="group block overflow-hidden border border-rule bg-paper-elevated"
          tabIndex={-1}
          aria-hidden="true"
        >
          <div className="relative aspect-[16/10]">
            {shot ? (
              <Image
                src={shot.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 80vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01] motion-reduce:transform-none"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-6">
                <p className="text-label text-ink-muted">Screenshot pending</p>
              </div>
            )}
          </div>
        </Link>
      </div>

      <div
        className={cn(
          "md:row-start-2",
          reversed
            ? "md:col-span-5 md:col-start-1"
            : "md:col-span-5 md:col-start-7",
        )}
      >
        <p className="text-label text-ink-muted">
          {number} / {project.category}
        </p>
        <h3 className="text-project mt-4">
          <Link href={caseHref} className="transition-colors hover:text-accent">
            {project.name}
          </Link>
        </h3>
        <p className="mt-4 max-w-[52ch] text-ink-muted">{project.summary}</p>

        <dl className="mt-8 grid gap-x-6 gap-y-4 border-t border-rule pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-label text-ink-muted">Role</dt>
            <dd className="mt-1.5">{project.role}</dd>
          </div>
          <div>
            <dt className="text-label text-ink-muted">Contribution</dt>
            <dd className="mt-1.5">{project.contribution}</dd>
          </div>
          <div className="sm:col-span-2">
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

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
          <Link
            href={caseHref}
            className="underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            Read the case study
          </Link>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Live demo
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
        </div>
      </div>
    </article>
  );
}
