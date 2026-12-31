import type { ExperienceItem, ProcessStep } from "@/types";

/**
 * Real roles only (employment, internship, education, or independent work).
 * Leave empty until Dexter supplies details. Each item is a placeholder-ready
 * shape; nothing is rendered unless `placeholder` is false.
 */
export const experience: ExperienceItem[] = [];

export function getExperience(): ExperienceItem[] {
  return experience.filter((item) => !item.placeholder);
}

/**
 * Development principles used on the About page.
 * Drafts only. Approve or replace before publishing.
 */
export const principles: ProcessStep[] = [];
