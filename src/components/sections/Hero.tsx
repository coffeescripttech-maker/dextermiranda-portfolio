"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { hero, site } from "@/data/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="hero-heading" className="container-ed pb-20 pt-10 md:pb-28 md:pt-16 lg:pb-36 lg:pt-20">
      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="flex flex-col"
      >
        <motion.div variants={item} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-rule pt-5">
          <p className="text-label flex items-center gap-3">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.label}
          </p>
          {site.availability ? (
            <p className="text-label text-accent">{site.availability}</p>
          ) : null}
        </motion.div>

        <motion.h1
          id="hero-heading"
          variants={item}
          className="text-hero mt-16 max-w-[15ch] md:mt-24 lg:mt-28"
        >
          {hero.headline}
        </motion.h1>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:items-end md:gap-8">
          <motion.p
            variants={item}
            className="text-lead text-ink-muted md:col-span-6 lg:col-span-5"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-wrap gap-3 md:col-span-6 md:col-start-7 md:justify-end lg:col-span-5 lg:col-start-8"
          >
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
