import type { SiteConfig } from "@/types";

/**
 * Single source of truth for identity and contact details.
 * Null values are shown as visible placeholders in the UI.
 * Do not add links, locations, or availability that are not confirmed.
 */
export const site: SiteConfig = {
  name: "Dexter Miranda",
  roleLabel: "Software Developer / Creative Builder",
  email: null, // TODO: public contact email
  url: null, // TODO: production domain, e.g. "https://dexter.example"
  location: null, // TODO: e.g. "Manila, Philippines"
  timeZone: null, // TODO: IANA zone, e.g. "Asia/Manila"
  availability: null, // TODO: only if true, e.g. "Open to new roles"
  resumeUrl: null, // TODO: "/resume/dexter-miranda-resume.pdf" once uploaded
  copyrightYear: 2026,
  socials: [
    { label: "GitHub", href: null, icon: "github" },
    { label: "LinkedIn", href: null, icon: "linkedin" },
  ],
};

/**
 * Homepage copy.
 * `draft: true` marks copy written as a proposal. Replace or approve it.
 * It contains only approach statements, not claims about history or results.
 */
export const hero = {
  label: site.roleLabel,
  headline: "Building thoughtful digital experiences through code and design.",
  intro:
    "I build web applications with attention to both sides of the work: the logic underneath and the experience on top. My approach is practical and deliberate, focused on software that is clear to use and easy to maintain.",
  draft: true,
  primaryCta: { label: "View selected work", href: "/projects" },
  secondaryCta: { label: "Get in touch", href: "/contact" },
};

export const aboutPreview = {
  heading: "Software that works well and feels considered.",
  body: "I am a software developer interested in the full shape of a product, from data and logic to layout and type. I enjoy taking an unclear problem, breaking it into parts, and assembling a solution that is simple to use and dependable. Most of my work lives in web development, where design and engineering meet. I learn continuously, ask questions early, and care about the small details that make software feel finished.",
  draft: true,
  link: { label: "More about Dexter", href: "/about" },
};

export const contactCta = {
  headline: "Have an idea worth building?",
  body: "Tell me about the project, the role, or the problem you want to solve. The contact page lists the best ways to reach me.",
  draft: true,
};
