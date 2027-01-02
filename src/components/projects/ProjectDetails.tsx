import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/types";

function DetailSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={label}
      className="grid gap-2 border-t border-g200 py-7 sm:grid-cols-[10rem_1fr] sm:gap-6"
    >
      <h2 className="pt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-g400">
        {label}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Prose({ text }: { text: string }) {
  return <p className="text-[13.5px] leading-relaxed text-g600">{text}</p>;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((line) => (
        <li key={line} className="flex gap-2.5">
          <span
            aria-hidden="true"
            className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-g300"
          />
          <span className="text-[13.5px] leading-relaxed text-g600">{line}</span>
        </li>
      ))}
    </ul>
  );
}

function EntryList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="flex flex-col gap-5">
      {items.map((entry) => (
        <div key={entry.title}>
          <h3 className="text-[14px] font-semibold leading-snug text-ink">{entry.title}</h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-g600">{entry.body}</p>
        </div>
      ))}
    </div>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  const study = project.caseStudy;
  if (!study) return null;

  return (
    <div className="reveal d2 pb-16">
      <DetailSection label="Overview">
        <Prose text={study.overview} />
      </DetailSection>

      <DetailSection label="The problem">
        <Prose text={study.problem} />
      </DetailSection>

      {study.objectives.length > 0 ? (
        <DetailSection label="Objectives">
          <BulletList items={study.objectives} />
        </DetailSection>
      ) : null}

      <DetailSection label="My role">
        <p className="text-[15px] font-semibold leading-snug text-ink">{study.role}</p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-g600">{study.contribution}</p>
      </DetailSection>

      {study.stack.length > 0 ? (
        <DetailSection label="Technology stack">
          <ul className="flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-g200 bg-white px-2.5 py-1 font-mono text-[12px] text-g600"
              >
                {tech}
              </li>
            ))}
          </ul>
        </DetailSection>
      ) : null}

      {study.technicalDecisions.length > 0 ? (
        <DetailSection label="Architecture and technical decisions">
          <EntryList items={study.technicalDecisions} />
        </DetailSection>
      ) : null}

      {study.process.length > 0 ? (
        <DetailSection label="Design and development process">
          <EntryList items={study.process} />
        </DetailSection>
      ) : null}

      {study.features.length > 0 ? (
        <DetailSection label="Key features">
          <EntryList items={study.features} />
        </DetailSection>
      ) : null}

      {study.challenges.length > 0 ? (
        <DetailSection label="Challenges and solutions">
          <div className="flex flex-col gap-5">
            {study.challenges.map((entry) => (
              <div key={entry.challenge} className="grid gap-3 sm:grid-cols-2 sm:gap-6">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-wider text-g400">
                    Challenge
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">
                    {entry.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-wider text-g400">
                    Solution
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-g600">
                    {entry.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DetailSection>
      ) : null}

      <DetailSection label="Verified outcomes">
        {study.outcomes.length > 0 ? (
          <BulletList items={study.outcomes} />
        ) : (
          <p className="text-[13.5px] leading-relaxed text-g600">
            No measured outcomes are reported for this project yet. Only results that can
            be verified appear here.
          </p>
        )}
      </DetailSection>

      {project.screenshots.length > 0 ? (
        <DetailSection label="Screenshots">
          <div className="flex flex-col gap-6">
            {project.screenshots.map((shot) => (
              <figure key={shot.src}>
                <div className="overflow-hidden rounded-xl border border-g200 bg-white">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1024px) 624px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-2.5 text-[12px] leading-relaxed text-g500">
                  {shot.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </DetailSection>
      ) : null}

      {project.liveUrl || project.repoUrl ? (
        <DetailSection label="Live demo and source code">
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-g700"
              >
                Visit live demo
                <ExternalLink aria-hidden="true" size={13} strokeWidth={1.5} />
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-g300 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-ink hover:border-ink"
              >
                <GithubIcon size={13} />
                View source code
              </a>
            ) : null}
          </div>
        </DetailSection>
      ) : null}
    </div>
  );
}
