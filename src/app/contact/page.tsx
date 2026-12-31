import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { PageHeader } from "@/components/ui/PageHeader";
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
      <PageHeader label={contactPage.label} title={contactPage.title} lead={contactPage.intro} />

      <section aria-labelledby="direct-heading" className="container-ed pb-24 md:pb-32">
        <Reveal className="grid gap-10 md:grid-cols-12 md:gap-8">
          <h2 id="direct-heading" className="text-section max-w-[10ch] md:col-span-3">
            Direct contact
          </h2>

          <div className="md:col-span-8 md:col-start-5">
            <div className="border-t border-rule">
              <div className="flex flex-col gap-4 border-b border-rule py-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-label text-ink-muted">Email</p>
                  {site.email ? (
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-2 inline-block text-xl underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {site.email}
                    </a>
                  ) : (
                    <p className="mt-2 text-ink-muted">Email address pending</p>
                  )}
                  <p className="mt-2 max-w-[48ch] text-sm text-ink-muted">
                    {contactDetails.emailNote}
                  </p>
                </div>
                {site.email ? <CopyEmail email={site.email} /> : null}
              </div>

              {site.socials.map((social) => {
                const Icon = icons[social.icon];
                return (
                  <div
                    key={social.label}
                    className="flex flex-col gap-3 border-b border-rule py-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-label text-ink-muted">{social.label}</p>
                      {social.href ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-2 text-xl underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          <Icon size={18} />
                          {displayUrl(social.href)}
                        </a>
                      ) : (
                        <p className="mt-2 text-ink-muted">{social.label} link pending</p>
                      )}
                    </div>
                    <p className="max-w-[36ch] text-sm text-ink-muted">
                      {contactDetails.socialNotes[social.label] ?? ""}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 max-w-[58ch] text-sm text-ink-muted">
              No contact form is used on this site yet. Messages sent by email reach the
              inbox directly.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
