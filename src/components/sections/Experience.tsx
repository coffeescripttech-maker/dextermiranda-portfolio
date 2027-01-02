import Link from "next/link";
import { getExperience } from "@/data/experience";
import { getConfirmedSkillGroups, skillGroups } from "@/data/skills";

export function Experience() {
  const items = getExperience();
  const confirmed = getConfirmedSkillGroups();
  const groups = confirmed.length > 0 ? confirmed : skillGroups;
  const hasConfirmed = confirmed.length > 0;
  const tools = Array.from(new Set(groups.flatMap((group) => group.items)));
  const shownTools = tools.slice(0, 12);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-24 py-14">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 id="experience-heading" className="font-pixel text-sm text-g400">
          02 — experience
        </h2>
        <Link
          href="/about#experience"
          className="font-mono text-[11px] uppercase tracking-wider text-g500 hover:text-ink"
        >
          full history →
        </Link>
      </div>

      {items.length > 0 ? (
        <div className="divide-y divide-g200 border-y border-g200">
          {items.map((item) => (
            <div
              key={`${item.organization}-${item.start}`}
              className="grid grid-cols-12 items-baseline gap-3 py-2.5"
            >
              <div className="col-span-2 font-mono text-[11px] text-g400">
                {item.start.slice(0, 4)}
              </div>
              <div className="col-span-10 text-[14px] font-medium text-ink sm:col-span-6">
                {item.role}
              </div>
              <div className="col-span-12 text-[13px] text-g500 sm:col-span-4 sm:text-right">
                {item.organization}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border-y border-g200 py-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-g400">
            Experience details pending
          </p>
          <p className="mt-2 max-w-[56ch] text-[13px] leading-relaxed text-g500">
            Employment, internships, and relevant education will appear here once they are
            confirmed. Roles appear with dates, responsibilities, and outcomes only.
          </p>
        </div>
      )}

      <div id="stack" className="mt-7 scroll-mt-24">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-g400">Stack</h3>
          <Link
            href="/about#stack"
            className="font-mono text-[11px] uppercase tracking-wider text-g500 hover:text-ink"
          >
            view all →
          </Link>
        </div>

        {hasConfirmed ? (
          <div className="flex flex-wrap gap-2">
            {shownTools.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-g200 bg-white px-2.5 py-1 font-mono text-[12px] text-g600"
              >
                {tech}
              </span>
            ))}
            {tools.length > shownTools.length ? (
              <Link
                href="/about#stack"
                className="rounded-md border border-dashed border-g300 px-2.5 py-1 font-mono text-[12px] text-g500 hover:border-g500 hover:text-ink"
              >
                + more
              </Link>
            ) : null}
          </div>
        ) : (
          <p className="font-mono text-[11px] uppercase tracking-wider text-g400">
            Not yet confirmed
          </p>
        )}
      </div>
    </section>
  );
}
