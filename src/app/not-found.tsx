import Link from "next/link";

export default function NotFound() {
  return (
    <section className="reveal flex flex-col items-start pb-24 pt-20 sm:pt-28">
      <p className="font-mono text-[11px] uppercase tracking-wider text-g400">404</p>
      <h1 className="mt-4 font-pixel text-3xl leading-none sm:text-[2.15rem]">
        page not found
      </h1>
      <p className="mt-4 max-w-[44ch] text-[14px] leading-relaxed text-g600">
        That page does not exist or has moved. Use the links to find your way back.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-g700"
        >
          Back home →
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-g300 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-ink hover:border-ink"
        >
          See projects
        </Link>
      </div>
    </section>
  );
}
