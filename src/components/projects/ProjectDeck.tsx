"use client";

import { useState } from "react";
import Link from "next/link";
import { Tag } from "lucide-react";
import { cn } from "@/lib/utils";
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

export function ProjectDeck({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const count = projects.length;

  if (count === 0) return null;

  function position(index: number): string {
    const offset = (index - active + count) % count;
    if (offset === 0) return "is-center";
    if (count === 1) return "is-back";
    if (count === 2) return "is-right";
    if (offset === 1) return "is-right";
    if (offset === 2) return "is-left";
    return "is-back";
  }

  return (
    <div className="deck" aria-label="Featured projects">
      {projects.map((project, index) => {
        const pos = position(index);
        const isCenter = pos === "is-center";
        const caseHref = `/projects/${project.slug}`;
        const tabIndex = isCenter ? undefined : -1;

        return (
          <article
            key={project.slug}
            aria-label={project.name}
            className={cn(
              "deck-card relative rounded-2xl border border-g200 bg-white p-5",
              pos,
            )}
          >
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
              <h3 className="font-pixel text-base leading-tight text-ink">{project.name}</h3>
            </div>

            <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-g600">
              {project.summary}
            </p>

            <div className="mt-4 flex items-center gap-2">
              <Link
                href={caseHref}
                tabIndex={tabIndex}
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-g700"
              >
                Read case study →
              </Link>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={tabIndex}
                  aria-label={`${project.name} website`}
                  className="ml-auto font-mono text-[10px] uppercase tracking-wider text-g500 hover:text-ink"
                >
                  site ↗
                </a>
              ) : null}
            </div>

            {!isCenter ? (
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show ${project.name}`}
                className="absolute inset-0 z-10 cursor-pointer rounded-2xl"
              />
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
