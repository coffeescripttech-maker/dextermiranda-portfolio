import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutPreview } from "@/data/site";

export function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-heading" className="container-ed section-pad">
      <SectionHeader index="01" label="About" />

      <Reveal className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
        <h2 id="about-heading" className="text-section max-w-[16ch] md:col-span-7">
          {aboutPreview.heading}
        </h2>

        <div className="md:col-span-4 md:col-start-9">
          <p className="prose-ed text-ink-muted">{aboutPreview.body}</p>
          <Link
            href={aboutPreview.link.href}
            className="mt-8 inline-block text-sm font-medium underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {aboutPreview.link.label}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
