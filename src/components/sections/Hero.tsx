import Image from "next/image";
import { hero, site } from "@/data/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative pb-16 pt-20 sm:pt-28">
      <div className="grid gap-9 sm:grid-cols-[18rem_1fr] sm:items-stretch sm:gap-10">
        {/* Portrait tile: dot field behind the photo */}
        <div className="reveal d1 w-full sm:max-w-[18rem]">
          <div className="relative aspect-square w-full select-none">
            <div
              aria-hidden="true"
              className="halftone halftone-wide absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_35%,#000_25%,transparent_80%)]"
            />
            <Image
              src="/images/profile-halftone.webp"
              alt={site.name}
              width={880}
              height={880}
              preload
              fetchPriority="high"
              sizes="(min-width: 640px) 18rem, 100vw"
              draggable={false}
              className="profile-fade relative block h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Name, intro, socials */}
        <div className="reveal d2 sm:flex sm:h-full sm:flex-col">
          <h1
            id="hero-heading"
            data-guide="name"
            className="font-pixel text-3xl leading-none sm:text-[2.15rem]"
          >
            {site.name}
          </h1>

          {hero.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={
                index === 0
                  ? "mt-6 text-[15px] leading-[1.95] text-g600 sm:mt-3.5 sm:text-[13.5px]"
                  : "mt-5 text-[15px] leading-[1.95] text-g600 sm:mt-2 sm:text-[13.5px]"
              }
            >
              {paragraph}
            </p>
          ))}

          <div
            data-guide="socials"
            className="reveal d3 mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[12px] text-g500 sm:mt-auto sm:pt-3"
          >
            {site.socials
              .filter((social): social is typeof social & { href: string } => Boolean(social.href))
              .map((social) => (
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
            {site.email ? (
              <a href={`mailto:${site.email}`} className="hover:text-ink">
                {site.email}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
