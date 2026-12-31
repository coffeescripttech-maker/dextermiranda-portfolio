import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getExperience } from "@/data/experience";
import { formatRange } from "@/lib/utils";

export function Experience() {
  const items = getExperience();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="container-ed section-pad">
      <SectionHeader index="04" label="Experience" />

      <Reveal className="mt-10 md:mt-14">
        <h2 id="experience-heading" className="text-section max-w-[16ch]">
          Where I have worked and learned.
        </h2>

        {items.length > 0 ? (
          <ol className="mt-12 md:mt-16">
            {items.map((item) => (
              <li
                key={`${item.organization}-${item.start}`}
                className="grid gap-4 border-t border-rule py-8 md:grid-cols-12 md:gap-8"
              >
                <p className="text-label text-ink-muted md:col-span-3 md:pt-1.5">
                  {formatRange(item.start, item.end)}
                </p>
                <div className="md:col-span-9">
                  <h3 className="text-project">{item.role}</h3>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    {item.organization}
                    {item.location ? ` — ${item.location}` : null}
                  </p>
                  {item.summary ? (
                    <p className="prose-ed mt-4 text-ink-muted">{item.summary}</p>
                  ) : null}
                  {item.responsibilities.length > 0 ? (
                    <ul className="mt-4 flex flex-col gap-2">
                      {item.responsibilities.map((line) => (
                        <li key={line} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          <span className="prose-ed">{line}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-12 border-t border-rule py-8 md:mt-16">
            <p className="text-label text-ink-muted">Experience details pending</p>
            <p className="mt-3 max-w-[58ch] text-sm text-ink-muted">
              Employment, internships, and relevant education will appear here once they are
              confirmed. Roles appear with dates, responsibilities, and outcomes only.
            </p>
          </div>
        )}
      </Reveal>
    </section>
  );
}
