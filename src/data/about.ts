import type { ProcessStep } from "@/types";

/**
 * About page copy.
 * All text below is draft copy (draft: true). It states approach and interests
 * only, with no claims about employers, clients, or results. Approve or replace it.
 */
export const aboutPage = {
  label: "About",
  title: "A developer who cares about how things work and how they feel.",
  lead: "I build web products end to end, with care for clear logic and clear interfaces." as string | null,
  draft: true,
};

export const aboutBio = {
  paragraphs: [
    "Hello. I am Dexter, a software developer who enjoys turning ideas into working, dependable web products. I care about both halves of the craft: the engineering that makes software correct and the design that makes it clear. That usually means thinking about structure, data, and performance alongside layout, type, and how each step feels to the person using it.",
    "I like problems that start messy. My first step is to understand the goal, the people who will use the product, and the constraints. Then I reduce the problem to its essential parts before I write code. I prefer simple solutions, readable code, and steady iteration over clever shortcuts.",
    "I ask questions early. I test what matters. I treat details such as empty states, loading behavior, and keyboard access as part of the work, not as extras. Software that respects the person using it is software that lasts.",
    "I am always learning, and I enjoy the parts of the process that push me to learn something new.",
  ],
  draft: true,
};

export const principles: ProcessStep[] = [
  {
    index: "01",
    title: "Useful first",
    body: "Start with the real problem. A feature that no one needs is not finished work. I ask what the product must help someone do, then build toward that.",
  },
  {
    index: "02",
    title: "Clear over clever",
    body: "Code and interfaces should explain themselves. I favor direct names, obvious structure, and interfaces that show what happens next.",
  },
  {
    index: "03",
    title: "Details are the work",
    body: "Empty states, error messages, focus order, and spacing carry real weight. Most of the trust people place in a product comes from small, consistent details.",
  },
  {
    index: "04",
    title: "Learn by building",
    body: "I sharpen my skills through small projects and steady practice. When I do not know something, I say so and find out.",
  },
];

export const interests = {
  intro:
    "These are the areas I keep returning to. Treat this list as a direction, not a set of certifications.",
  items: [
    {
      title: "Interface design and typography",
      body: "How type, spacing, and rhythm shape the way people read and move through a page.",
    },
    {
      title: "Web performance",
      body: "Fast pages and stable layouts, measured rather than guessed.",
    },
    {
      title: "Accessibility",
      body: "Interfaces that work with a keyboard, a screen reader, or a small screen without extra effort.",
    },
    {
      title: "Developer experience",
      body: "Clean project structure, useful tooling, and code that is easy for the next person to change.",
    },
  ],
  draft: true,
};

export const collaboration = {
  heading: "How I work with people.",
  paragraphs: [
    "I work best when the goal is clear and people can talk plainly about what is working and what is not. I share progress early, in small pieces, so feedback arrives while it is still cheap to use.",
    "I ask questions when requirements are unclear. I write down decisions so the team has a record of why something was built a certain way. I review code with care and accept review on my own work the same way.",
    "I am comfortable working independently and as part of a team. Either way, I keep the people around me informed and I finish what I start.",
  ],
  draft: true,
};
