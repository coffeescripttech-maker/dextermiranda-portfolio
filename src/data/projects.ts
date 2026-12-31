import type { Project } from "@/types";

/**
 * Real projects only. Every entry must have genuine screenshots and truthful
 * case-study content. Leave the list empty until Dexter supplies them.
 * Set `placeholder: true` only for drafts that clearly render as placeholders.
 *
 * Template:
 * {
 *   slug: "project-slug",
 *   name: "Project name",
 *   category: "Web application",
 *   summary: "One sentence.",
 *   intro: "Short intro for the case study header.",
 *   role: "Solo developer",
 *   contribution: "What Dexter built.",
 *   stack: ["Next.js", "TypeScript"],
 *   year: "2026",
 *   liveUrl: null,
 *   repoUrl: null,
 *   featured: true,
 *   placeholder: false,
 *   screenshots: [{ src: "/projects/slug/home.webp", alt: "Home screen", width: 1600, height: 1000 }],
 *   caseStudy: { overview: "", problem: "", objectives: [], role: "", contribution: "", stack: [],
 *     technicalDecisions: [], process: [], features: [], challenges: [], outcomes: [] },
 * }
 */
export const projects: Project[] = [];

/** Published projects that are safe to show as real work. */
export function getPublishedProjects(): Project[] {
  return projects.filter((project) => !project.placeholder);
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return getPublishedProjects().map((project) => project.slug);
}
