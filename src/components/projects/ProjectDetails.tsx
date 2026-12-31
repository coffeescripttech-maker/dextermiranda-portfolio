import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

function DetailSection({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={label}
      className="grid gap-5 border-t border-rule py-10 md:grid-cols-12 md:gap-8 md:py-14"
    >
      <p className="text-label text-ink-muted md:col-span-3 md:pt-1">
        {index} — {label}
      </p>
      <div className="md:col-span-8 md:col-start-5">{children}</div>
    </section>
  );
}

function Prose({ text }: { text: string }) {
  return <p className="prose-ed text-ink-muted">{text}</p>;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((line) => (
        <li key={line} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent"
          />
          <span className="prose-ed">{line}</span>
        </li>
      ))}
    </ul>
  );
}

interface ProjectDetailsProps {
  project: Project;
}

/**
 * Case study body. Renders the fourteen required blocks in order.
 * Empty optional lists are omitted instead of filled with invented content.
 */
export function ProjectDetails({ project }: ProjectDetailsProps) {
  const study = project.caseStudy;
  if (!study) return null;

  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  return (
    <div className="container-ed pb-24 md:pb-32">
      <DetailSection index={next()} label="Overview">
        <Prose text={study.overview} />
      </DetailSection>

      <DetailSection index={next()} label="The problem">
        <Prose text={study.problem} />
      </DetailSection>

      {study.objectives.length > 0 ? (
        <DetailSection index={next()} label="Objectives">
          <BulletList items={study.objectives} />
        </DetailSection>
      ) : null}

      <DetailSection index={next()} label="My role">
        <p className="font-serif text-2xl leading-snug md:text-3xl">{study.role}</p>
        <p className="prose-ed mt-4 text-ink-muted">{study.contribution}</p>
      </DetailSection>

      {study.stack.length > 0 ? (
        <DetailSection index={next()} label="Technology stack">
          <ul className="flex flex-wrap gap-1.5">
            {study.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-[2px] bg-accent-soft px-2 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </DetailSection>
      ) : null}

      {study.technicalDecisions.length > 0 ? (
        <DetailSection index={next()} label="Architecture and technical decisions">
          <div className="flex flex-col gap-8">
            {study.technicalDecisions.map((entry) => (
              <div key={entry.title}>
                <h2 className="text-project">{entry.title}</h2>
                <p className="prose-ed mt-3 text-ink-muted">{entry.body}</p>
              </div>
            ))}
          </div>
        </DetailSection>
      ) : null}

      {study.process.length > 0 ? (
        <DetailSection index={next()} label="Design and development process">
          <div className="flex flex-col gap-8">
            {study.process.map((entry) => (
              <div key={entry.title}>
                <h2 className="text-project">{entry.title}</h2>
                <p className="prose-ed mt-3 text-ink-muted">{entry.body}</p>
              </div>
            ))}
          </div>
        </DetailSection>
      ) : null}

      {study.features.length > 0 ? (
        <DetailSection index={next()} label="Key features">
          <div className="flex flex-col gap-8">
            {study.features.map((entry) => (
              <div key={entry.title}>
                <h2 className="text-project">{entry.title}</h2>
                <p className="prose-ed mt-3 text-ink-muted">{entry.body}</p>
              </div>
            ))}
          </div>
        </DetailSection>
      ) : null}

      {study.challenges.length > 0 ? (
        <DetailSection index={next()} label="Challenges and solutions">
          <div className="flex flex-col gap-8">
            {study.challenges.map((entry) => (
              <div key={entry.challenge} className="grid gap-3 sm:grid-cols-2 sm:gap-8">
                <div>
                  <h2 className="text-label text-ink-muted">Challenge</h2>
                  <p className="mt-2">{entry.challenge}</p>
                </div>
                <div>
                  <h2 className="text-label text-ink-muted">Solution</h2>
                  <p className="mt-2 text-ink-muted">{entry.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </DetailSection>
      ) : null}

      <DetailSection index={next()} label="Verified outcomes">
        {study.outcomes.length > 0 ? (
          <BulletList items={study.outcomes} />
        ) : (
          <p className="prose-ed text-ink-muted">
            No measured outcomes are reported for this project yet. Only results that can be
            verified appear here.
          </p>
        )}
      </DetailSection>

      {project.screenshots.length > 0 ? (
        <DetailSection index={next()} label="Screenshots">
          <div className="flex flex-col gap-8">
            {project.screenshots.map((shot) => (
              <figure key={shot.src}>
                <div className="overflow-hidden border border-rule bg-paper-elevated">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-ink-muted">{shot.alt}</figcaption>
              </figure>
            ))}
          </div>
        </DetailSection>
      ) : null}

      {project.liveUrl || project.repoUrl ? (
        <DetailSection index={next()} label="Live demo and source code">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent",
                )}
              >
                Visit live demo
                <ExternalLink aria-hidden="true" size={15} strokeWidth={1.5} />
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-rule px-5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-paper-elevated"
              >
                <GithubIcon size={15} />
                View source code
              </a>
            ) : null}
          </div>
        </DetailSection>
      ) : null}
    </div>
  );
}
