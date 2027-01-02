import type { Metadata } from "next";
import { ExternalLink, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { PageIntro } from "@/components/ui/PageIntro";
import { contactDetails, contactPage } from "@/data/contact";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { displayUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Dexter Miranda by email, GitHub, or LinkedIn for roles, collaborations, and project inquiries.",
  path: "/contact",
});

const icons = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail, twitter: Mail } as const;

export default function ContactPage() {
  return (
    <>
      <PageIntro title="contact" lead={contactPage.intro} />

      <section aria-labelledby="say-hello-heading" className="reveal d2 pb-16">
        <h2 id="say-hello-heading" className="font-pixel text-2xl leading-none">
          say hello
        </h2>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-g600">
          For work, collabs, or just to say hi, drop me a line.
        </p>

        {site.email ? (
          <>
            <div className="mt-5 flex max-w-md items-center gap-2 rounded-lg border border-g200 bg-g50 p-1.5">
              <span className="flex-1 truncate px-2 font-mono text-[13px] text-ink">
                {site.email}
              </span>
              <CopyEmail email={site.email} />
            </div>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block max-w-md rounded-lg border border-g300 px-4 py-2.5 text-center text-sm font-medium text-ink hover:border-ink"
            >
              Open mail app
            </a>
            <p className="mt-3 max-w-md text-[12px] leading-relaxed text-g500">
              {contactDetails.emailNote}
            </p>
          </>
        ) : (
          <p className="mt-5 font-mono text-[12px] text-g400">Email address pending</p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-g200 pt-5 font-mono text-[11px] uppercase tracking-wider text-g400">
          {site.availability ? (
            <span className="flex items-center gap-2 text-g500">
              <span
                aria-hidden="true"
                className="pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              {site.availability}
            </span>
          ) : null}
          {site.location ? <span>{site.location}</span> : null}
        </div>

        <div className="mt-8">
          <p className="mb-3 font-mono text-[10.5px] uppercase tracking-wider text-g400">
            Elsewhere
          </p>
          <div className="flex max-w-md flex-col gap-2">
            {site.socials.map((social) => {
              const Icon = icons[social.icon];
              return social.href ? (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 rounded-lg border border-g200 px-3.5 py-2.5 hover:border-ink sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="flex items-center gap-2 text-[14px] font-medium text-ink">
                      <Icon size={15} />
                      {social.label}
                    </span>
                    {contactDetails.socialNotes[social.label] ? (
                      <span className="mt-0.5 pl-[23px] text-[12px] text-g500">
                        {contactDetails.socialNotes[social.label]}
                      </span>
                    ) : null}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 self-start font-mono text-[12px] text-g400 group-hover:text-ink sm:self-auto">
                    {displayUrl(social.href)}
                    <ExternalLink aria-hidden="true" size={12} strokeWidth={1.5} />
                  </span>
                </a>
              ) : (
                <div
                  key={social.label}
                  className="flex items-center justify-between gap-3 rounded-lg border border-g200 px-3.5 py-2.5"
                >
                  <span className="flex items-center gap-2 text-[14px] font-medium text-ink">
                    <Icon size={15} />
                    {social.label}
                  </span>
                  <span className="font-mono text-[12px] text-g400">link pending</span>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 max-w-md text-[12px] leading-relaxed text-g500">
          No contact form is used on this site yet. Messages sent by email reach the inbox
          directly.
        </p>
      </section>
    </>
  );
}
