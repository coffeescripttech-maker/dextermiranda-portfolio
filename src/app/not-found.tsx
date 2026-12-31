import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-ed section-pad">
      <p className="text-label flex items-center gap-3 border-t border-rule pt-5 text-ink-muted">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        404
      </p>
      <h1 className="text-title mt-14 max-w-[14ch] md:mt-20">This page does not exist.</h1>
      <p className="text-lead mt-8 text-ink-muted">
        The address may be misspelled, or the page may have moved. Try one of the links
        below instead.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <ButtonLink href="/">Back to home</ButtonLink>
        <Link
          href="/projects"
          className="text-sm font-medium underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          View projects
        </Link>
      </div>
    </section>
  );
}
