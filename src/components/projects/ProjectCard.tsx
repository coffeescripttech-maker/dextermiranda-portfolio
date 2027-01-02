import Image from "next/image";
import Link from "next/link";
import { Tag } from "lucide-react";
import type { Project } from "@/types";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ProjectCard({ project }: { project: Project }) {
  const shot = project.screenshots[0];
  const caseHref = `/projects/${project.slug}`;

  return (
    <article className="group rounded-2xl border border-g200 bg-white p-5 transition-colors hover:border-g300">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white">
          <Tag aria-hidden="true" size={9} strokeWidth={2} />
          {project.category}
        </span>
        {project.year ? (
          <span className="rounded-full border border-g300 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-g500">
            {project.year}
          </span>
        ) : null}
        <span className="rounded-full border border-g300 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-g500">
          Case study
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-g200 bg-g50 font-pixel text-base leading-none text-ink shadow-sm"
        >
          {initials(project.name)}
        </span>
        <h2 className="font-pixel text-base leading-tight text-ink">
          <Link href={caseHref} className="hover:text-g500">
            {project.name}
          </Link>
        </h2>
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-g600">{project.summary}</p>

      {shot ? (
        <Link
          href={caseHref}
          tabIndex={-1}
          aria-hidden="true"
          className="mt-4 block overflow-hidden rounded-lg border border-g200"
        >
          <span className="relative block aspect-[1392/752] overflow-hidden bg-g50">
            <Image
              src={shot.src}
              alt=""
              fill
              sizes="(min-width: 768px) 624px, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
            />
          </span>
        </Link>
      ) : null}

      {project.stack.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-g200 bg-white px-2.5 py-1 font-mono text-[12px] text-g600"
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 flex items-center gap-2 border-t border-g100 pt-4">
        <Link
          href={caseHref}
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-g700"
        >
          Read case study →
        </Link>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} website`}
            className="ml-auto font-mono text-[10px] uppercase tracking-wider text-g500 hover:text-ink"
          >
            site ↗
          </a>
        ) : null}
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} source code`}
            className={
              project.liveUrl
                ? "font-mono text-[10px] uppercase tracking-wider text-g500 hover:text-ink"
                : "ml-auto font-mono text-[10px] uppercase tracking-wider text-g500 hover:text-ink"
            }
          >
            source ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
