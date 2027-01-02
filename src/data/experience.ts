import type { ExperienceItem, ProcessStep } from "@/types";

/**
 * SAMPLE DATA — the roles below are fictional samples so the timeline renders
 * during preview. Replace them with real employment, internship, education,
 * or independent work. Keep `placeholder: false` only for real entries.
 */
export const experience: ExperienceItem[] = [
  {
    role: "Junior Web Developer",
    organization: "Northbridge Digital",
    start: "2024-06",
    end: null,
    location: "Remote",
    summary:
      "Build and maintain client web applications with a small product team, from interface work to API integration.",
    responsibilities: [
      "Build responsive pages and reusable components in Next.js and TypeScript.",
      "Connect frontend features to REST APIs and handle loading, empty, and error states.",
      "Review pull requests and keep accessibility checks part of each release.",
      "Write short handover notes so content and code stay easy to maintain.",
    ],
    placeholder: false, // SAMPLE
  },
  {
    role: "Web Development Intern",
    organization: "Studio Kite",
    start: "2023-11",
    end: "2024-05",
    location: "Manila, Philippines",
    summary:
      "Supported the studio on marketing sites and small internal tools while learning production workflow.",
    responsibilities: [
      "Converted design files into responsive layouts with clean semantic markup.",
      "Fixed layout and accessibility issues found during internal reviews.",
      "Maintained shared styles and documented common components.",
    ],
    placeholder: false, // SAMPLE
  },
  {
    role: "Freelance Web Developer",
    organization: "Independent",
    start: "2023-01",
    end: "2023-10",
    location: "Remote",
    summary:
      "Designed and built small websites for local businesses and personal projects.",
    responsibilities: [
      "Gathered requirements directly from clients and agreed on scope.",
      "Built, tested, and deployed static and database-backed sites.",
    ],
    placeholder: false, // SAMPLE
  },
];

export function getExperience(): ExperienceItem[] {
  return experience.filter((item) => !item.placeholder);
}

/**
 * Development principles used on the About page.
 * Drafts only. Approve or replace before publishing.
 */
export const principles: ProcessStep[] = [];
