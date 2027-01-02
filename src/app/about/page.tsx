import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";
import { aboutBio, aboutPage, collaboration, interests, principles } from "@/data/about";
import { getExperience } from "@/data/experience";
import { getConfirmedSkillGroups, skillGroups } from "@/data/skills";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { formatRange } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Dexter Miranda: a software developer focused on useful, well-designed web products, clear code, and thoughtful interfaces.",
  path: "/about",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Software Developer",
  description: aboutPage.title,
  ...(site.url ? { url: site.url } : {}),
  ...(site.email ? { email: site.email } : {}),
  ...(site.socials.some((s) => s.href)
    ? { sameAs: site.socials.filter((s) => s.href).map((s) => s.href) }
    : {}),
};

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-[10.5px] uppercase tracking-wider text-g400">{children}</h2>
  );
}

export default function AboutPage() {
  const roles = getExperience();
  const confirmed = getConfirmedSkillGroups();
  const hasConfirmed = confirmed.length > 0;
  const groups = hasConfirmed ? confirmed : skillGroups;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <PageIntro title="about" lead={aboutPage.lead} />

      {/* Bio */}
      <section aria-label="Background" className="reveal d2 pb-4">
        <div className="flex flex-col gap-4">
          {aboutBio.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={
                index === 0
                  ? "text-[14.5px] leading-[1.85] text-g700"
                  : "text-[13.5px] leading-[1.85] text-g600"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="reveal d3 scroll-mt-24 border-t border-g200 pb-4 pt-10"
      >
        <div className="mb-6 flex items-baseline justify-between">
          <h2 id="experience-heading" className="font-pixel text-sm text-g400">
            experience
          </h2>
          <Link
            href="/contact"
            className="font-mono text-[11px] uppercase tracking-wider text-g500 hover:text-ink"
          >
            get in touch →
          </Link>
        </div>

        {roles.length > 0 ? (
          <div className="flex flex-col">
            {roles.map((item, index) => (
              <article
                key={`${item.organization}-${item.start}`}
                className={
                  index === 0
                    ? "grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6"
                    : "grid gap-2 border-t border-g100 pt-5 sm:grid-cols-[9rem_1fr] sm:gap-6"
                }
              >
                <div>
                  <p className="font-mono text-[11px] text-g400">
                    {formatRange(item.start, item.end)}
                  </p>
                  {item.location ? (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-g400">
                      {item.location}
                    </p>
                  ) : null}
                </div>
                <div className="pb-6">
                  <h3 className="text-[15px] font-semibold leading-snug text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-g500">{item.organization}</p>
                  {item.summary ? (
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-g600">
                      {item.summary}
                    </p>
                  ) : null}
                  {item.responsibilities.length > 0 ? (
                    <ul className="mt-2.5 flex flex-col gap-1.5">
                      {item.responsibilities.map((line) => (
                        <li key={line} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-g300"
                          />
                          <span className="text-[13.5px] leading-relaxed text-g600">
                            {line}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div>
            <p className="text-[13px] leading-relaxed text-g500">
              Employment, internships, and relevant education will appear here once they
              are confirmed. Roles appear with dates, responsibilities, and outcomes only.
            </p>
          </div>
        )}
      </section>

      {/* Principles */}
      <section
        aria-labelledby="principles-heading"
        className="reveal border-t border-g200 py-10"
      >
        <div className="mb-6">
          <h2 id="principles-heading" className="font-pixel text-sm text-g400">
            principles
          </h2>
          <p className="mt-2 text-[13px] text-g500">How I approach the work.</p>
        </div>
        <div className="flex flex-col">
          {principles.map((principle, index) => (
            <div
              key={principle.index}
              className={
                index === 0
                  ? "grid gap-1.5 sm:grid-cols-[9rem_1fr] sm:gap-6"
                  : "grid gap-1.5 border-t border-g100 pt-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
              }
            >
              <h3 className="text-[14px] font-semibold text-ink">{principle.title}</h3>
              <p className="pb-4 text-[13.5px] leading-relaxed text-g600">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section aria-labelledby="interests-heading" className="reveal border-t border-g200 py-10">
        <div className="mb-6">
          <h2 id="interests-heading" className="font-pixel text-sm text-g400">
            interests
          </h2>
          <p className="mt-2 max-w-[52ch] text-[13px] leading-relaxed text-g500">
            {interests.intro}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {interests.items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-g200 bg-white p-4 transition-colors hover:border-g300"
            >
              <h3 className="text-[13px] font-semibold leading-snug text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-g600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section id="stack" aria-labelledby="stack-heading" className="reveal scroll-mt-24 border-t border-g200 py-10">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 id="stack-heading" className="font-pixel text-sm text-g400">
            stack
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-g400">
            tools I use
          </span>
        </div>

        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <div key={group.title}>
              <GroupLabel>{group.title}</GroupLabel>
              <p className="mt-1 text-[13px] text-g500">{group.description}</p>
              {hasConfirmed ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-g200 bg-white px-2.5 py-1 font-mono text-[12px] text-g600"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-g400">
                  Not yet confirmed
                </p>
              )}
            </div>
          ))}
        </div>

        {hasConfirmed ? null : (
          <p className="mt-6 text-[12px] leading-relaxed text-g500">
            Skills are listed only after they are confirmed. No ratings or percentage bars.
          </p>
        )}

        <div className="mt-8">
          {site.resumeUrl ? (
            <a
              href={site.resumeUrl}
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-g700"
            >
              Download resume ↗
            </a>
          ) : (
            <p className="font-mono text-[11px] uppercase tracking-wider text-g400">
              Resume download coming soon
            </p>
          )}
        </div>
      </section>

      {/* Collaboration */}
      <section aria-labelledby="collaboration-heading" className="reveal border-t border-g200 pb-16 pt-10">
        <div className="mb-6">
          <h2 id="collaboration-heading" className="font-pixel text-sm text-g400">
            collaboration
          </h2>
          <p className="mt-2 text-[14px] font-medium text-ink">{collaboration.heading}</p>
        </div>
        <div className="flex flex-col gap-3.5">
          {collaboration.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-[13.5px] leading-relaxed text-g600">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-g700"
          >
            Say hello →
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-g300 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-ink hover:border-ink"
          >
            See projects
          </Link>
        </div>
      </section>
    </>
  );
}
