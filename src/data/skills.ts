import type { SkillGroup } from "@/types";

/**
 * SAMPLE DATA — the groups below are confirmed only so the section renders
 * during preview. Confirm each item against real skills before launch.
 * No ratings or percentages.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces, component systems, and responsive layout.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    confirmed: true, // SAMPLE
  },
  {
    title: "Backend",
    description: "Server logic, data flow, and APIs.",
    items: ["Node.js", "APIs", "PostgreSQL"],
    confirmed: true, // SAMPLE
  },
  {
    title: "Tools",
    description: "Daily workflow and delivery.",
    items: ["Git", "GitHub", "VS Code", "Vercel"],
    confirmed: true, // SAMPLE
  },
];

export function getConfirmedSkillGroups(): SkillGroup[] {
  return skillGroups.filter((group) => group.confirmed && group.items.length > 0);
}
