import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutBio, aboutPage, collaboration, interests, principles } from "@/data/about";
import { getConfirmedSkillGroups, skillGroups } from "@/data/skills";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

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

export default function AboutPage() {
  const confirmed = getConfirmedSkillGroups();
  const hasConfirmed = confirmed.length > 0;
  const groups = hasConfirmed ? confirmed : skillGroups;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <PageHeader label={aboutPage.label} title={aboutPage.title} lead={aboutPage.lead} />

      <section aria-labelledby="bio-heading" className="container-ed pb-20 md:pb-28">
        <Reveal className="grid gap-10 md:grid-cols-12 md:gap-8">
          <h2 id="bio-heading" className="text-section max-w-[10ch] md:col-span-3">
            Background
          </h2>
          <div className="flex flex-col gap-5 md:col-span-8 md:col-start-5">
            {aboutBio.paragraphs.map((paragraph) => (
              <p key={paragraph} className="prose-ed text-ink-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="principles-heading" className="container-ed section-pad">
        <SectionHeader index="01" label="Principles" />
        <Reveal className="mt-10 md:mt-14">
          <h2 id="principles-heading" className="text-section max-w-[14ch]">
            How I approach the work.
          </h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 md:mt-16 md:grid-cols-2">
            {principles.map((principle) => (
              <li key={principle.index} className="border-t border-rule pt-5">
                <p className="text-label text-ink-muted">{principle.index}</p>
                <h3 className="text-project mt-4">{principle.title}</h3>
                <p className="prose-ed mt-3 text-ink-muted">{principle.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section aria-labelledby="interests-heading" className="container-ed section-pad">
        <SectionHeader index="02" label="Interests" />
        <Reveal className="mt-10 md:mt-14">
          <h2 id="interests-heading" className="text-section max-w-[14ch]">
            What I keep learning.
          </h2>
          <p className="prose-ed mt-6 text-ink-muted">{interests.intro}</p>
          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2">
            {interests.items.map((item) => (
              <div key={item.title} className="border-t border-rule pt-5">
                <h3 className="text-project">{item.title}</h3>
                <p className="prose-ed mt-3 text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="capabilities-heading" className="container-ed section-pad">
        <SectionHeader index="03" label="Capabilities" />
        <Reveal className="mt-10 md:mt-14">
          <h2 id="capabilities-heading" className="text-section max-w-[14ch]">
            Tools and technologies.
          </h2>

          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title} className="border-t border-rule pt-5">
                <h3 className="text-project">{group.title}</h3>
                <p className="mt-3 max-w-[34ch] text-sm text-ink-muted">
                  {group.description}
                </p>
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
              This list is filled only with confirmed technologies. No ratings or percentage
              bars.
            </p>
          )}

          <div className="mt-14 border-t border-rule pt-8">
            {site.resumeUrl ? (
              <ButtonLink href={site.resumeUrl} variant="secondary">
                Download resume
              </ButtonLink>
            ) : (
              <p className="text-label text-ink-muted">Resume download coming soon</p>
            )}
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="collaboration-heading" className="container-ed section-pad">
        <SectionHeader index="04" label="Collaboration" />
        <Reveal className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
          <h2 id="collaboration-heading" className="text-section max-w-[14ch] md:col-span-5">
            {collaboration.heading}
          </h2>
          <div className="flex flex-col gap-5 md:col-span-6 md:col-start-7">
            {collaboration.paragraphs.map((paragraph) => (
              <p key={paragraph} className="prose-ed text-ink-muted">
                {paragraph}
              </p>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/contact">Get in touch</ButtonLink>
              <Link
                href="/projects"
                className="text-sm font-medium underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                See projects
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
