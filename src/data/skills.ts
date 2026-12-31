import type { SkillGroup } from "@/types";

/**
 * Only confirmed technologies are shown. The brief lists the target stack;
 * each group stays hidden until Dexter confirms it (`confirmed: true`).
 * To confirm a group, set confirmed: true and keep only items he actually uses.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces, component systems, and responsive layout.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    confirmed: false,
  },
  {
    title: "Backend",
    description: "Server logic, data flow, and APIs.",
    items: ["Node.js", "APIs"],
    confirmed: false,
  },
  {
    title: "Tools",
    description: "Daily workflow and delivery.",
    items: ["Git", "GitHub", "VS Code"],
    confirmed: false,
  },
];

export function getConfirmedSkillGroups(): SkillGroup[] {
  return skillGroups.filter((group) => group.confirmed && group.items.length > 0);
}
