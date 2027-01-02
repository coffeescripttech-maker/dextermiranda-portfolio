import type { SiteConfig } from "@/types";

/**
 * Single source of truth for identity and contact details.
 * Null values are shown as visible placeholders in the UI.
 *
 * SAMPLE DATA — every value marked "SAMPLE" below is a placeholder for preview.
 * Replace it with real details before launch. The email, domain, and social
 * links use reserved example addresses so they cannot point to real accounts.
 */
export const site: SiteConfig = {
  name: "Dexter Miranda",
  roleLabel: "Software Developer / Creative Builder",
  email: "dexter@example.com", // SAMPLE
  url: "https://dexter-miranda.example", // SAMPLE production domain
  location: "Manila, Philippines", // SAMPLE
  timeZone: "Asia/Manila", // SAMPLE
  availability: "Open to new roles", // SAMPLE — only keep if true
  resumeUrl: null, // TODO: "/resume/dexter-miranda-resume.pdf" once uploaded
  copyrightYear: 2026,
  socials: [
    { label: "GitHub", href: "https://github.com/your-username", icon: "github" }, // SAMPLE
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-profile", icon: "linkedin" }, // SAMPLE
  ],
};

/**
 * Homepage copy.
 * `draft: true` marks copy written as a proposal. Replace or approve it.
 * It contains only approach statements, not claims about history or results.
 */
export const hero = {
  paragraphs: [
    "I'm a software developer. I build web applications with attention to both sides of the work: the logic underneath and the experience on top.",
    "My approach is practical and deliberate, focused on software that is clear to use and easy to maintain.",
  ],
  draft: true,
};

export const contactCta = {
  label: "Get in touch",
  headline: "Say hello",
  body: "For work, collabs, or just to say hi, send a line. Tell me about the project, the role, or the problem you want to solve.",
  draft: true,
};
