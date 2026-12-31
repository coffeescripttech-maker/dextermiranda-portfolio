import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { contactCta, site } from "@/data/site";

export function ContactCTA() {
  return (
    <section aria-labelledby="contact-cta-heading" className="container-ed section-pad">
      <Reveal className="border-t border-rule pt-10 md:pt-14">
        <h2 id="contact-cta-heading" className="text-title max-w-[14ch]">
          {contactCta.headline}
        </h2>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <p className="text-lead text-ink-muted md:col-span-6 lg:col-span-5">
            {contactCta.body}
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end lg:col-span-5 lg:col-start-8">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
            {site.email ? (
              <ButtonLink href={`mailto:${site.email}`} variant="secondary">
                Email Dexter
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
