import Link from "next/link";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { contactCta, site } from "@/data/site";

export function ContactCTA() {
  const socials = site.socials.filter(
    (social): social is typeof social & { href: string } => Boolean(social.href),
  );

  return (
    <section aria-labelledby="contact-heading" className="pb-16 pt-14">
      <p className="font-mono text-[11px] uppercase tracking-wider text-g400">
        {contactCta.label}
      </p>
      <h2 id="contact-heading" className="mt-3 font-pixel text-2xl leading-none">
        {contactCta.headline}
      </h2>
      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-g600">{contactCta.body}</p>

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
        </>
      ) : (
        <p className="mt-5 font-mono text-[12px] text-g400">Email address pending</p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] text-g500">
        <Link href="/contact" className="hover:text-ink">
          all contact options →
        </Link>
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            {social.label.toLowerCase()} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
