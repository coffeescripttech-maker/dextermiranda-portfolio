import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getExperience } from "@/data/experience";
import { getPublishedProjects } from "@/data/projects";
import { getConfirmedSkillGroups, skillGroups } from "@/data/skills";

/** Three factual counts computed from the data files. */
export function Facts() {
  const projectCount = getPublishedProjects().length;
  const roleCount = getExperience().length;
  const confirmed = getConfirmedSkillGroups();
  const groups = confirmed.length > 0 ? confirmed : skillGroups;
  const toolCount = new Set(groups.flatMap((group) => group.items)).size;

  const facts = [
    { value: projectCount, label: "case studies", href: "/projects" },
    { value: roleCount, label: "roles", href: "/about#experience" },
    { value: toolCount, label: "tools in the stack", href: "/about#stack" },
  ];

  return (
    <section
      aria-label="At a glance"
      data-guide="stats"
      className="grid grid-cols-3 divide-x divide-g200 border-t border-g200"
    >
      {facts.map((fact, index) => (
        <Link
          key={fact.label}
          href={fact.href}
          className={
            index === 0
              ? "group block py-6 pr-3 sm:pr-5"
              : index === 1
                ? "group block px-3 py-6 sm:px-5"
                : "group block py-6 pl-3 sm:pl-5"
          }
        >
          <div className="flex items-center gap-1">
            <span className="font-pixel text-lg leading-none">
              {String(fact.value).padStart(2, "0")}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              size={14}
              strokeWidth={1.5}
              className="text-g300 transition-colors group-hover:text-ink"
            />
          </div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-g500 group-hover:text-ink">
            {fact.label}
          </div>
        </Link>
      ))}
    </section>
  );
}
