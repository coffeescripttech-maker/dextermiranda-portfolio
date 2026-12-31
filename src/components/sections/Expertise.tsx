import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getConfirmedSkillGroups, skillGroups } from "@/data/skills";

export function Expertise() {
  const confirmed = getConfirmedSkillGroups();
  const hasConfirmed = confirmed.length > 0;
  const groups = hasConfirmed ? confirmed : skillGroups;

  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="container-ed section-pad">
      <SectionHeader index="03" label="Expertise" />

      <Reveal className="mt-10 md:mt-14">
        <h2 id="expertise-heading" className="text-section max-w-[16ch]">
          Tools I use to build.
        </h2>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
          {groups.map((group) => (
            <div key={group.title} className="border-t border-rule pt-5">
              <h3 className="text-project">{group.title}</h3>
              <p className="mt-3 max-w-[34ch] text-sm text-ink-muted">{group.description}</p>

              {hasConfirmed ? (
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[2px] bg-accent-soft px-2 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-label mt-6 text-ink-muted">Not yet confirmed</p>
              )}
            </div>
          ))}
        </div>

        {hasConfirmed ? null : (
          <p className="mt-10 max-w-[62ch] text-sm text-ink-muted">
            Skills are listed only after they are confirmed. No ratings or percentage bars.
          </p>
        )}
      </Reveal>
    </section>
  );
}
