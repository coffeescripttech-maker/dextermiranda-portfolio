/**
 * Guided cursor tour on the home page.
 * Each step points at an element marked with `data-guide="<target>"`.
 * Edit the lines below to change what the guide says.
 */
export type TourAnchor = "above" | "below" | "right";

export interface TourStep {
  /** `data-guide` key of the target element. Leave out for a free-floating line. */
  target?: string;
  /** Where the cursor sits relative to the target. Defaults to the right side. */
  at?: TourAnchor;
  /** Scroll the target into view before pointing at it. */
  reveal?: boolean;
  /** Still show the step when its target is missing or off screen. */
  free?: boolean;
  text: string;
}

export const tour = {
  /** Name shown in the cursor's tag. */
  name: "Dexter",
  ask: {
    title: "Want a quick tour?",
    body: "My cursor will show you around the site.",
    accept: "yes, show me",
    decline: "no thanks",
  },
  replay: "take the tour again",
  dismiss: "Dismiss tour prompt",
  steps: [
    {
      target: "name",
      at: "above",
      free: true,
      text: "Hi! I'm Dexter. Welcome to my site.",
    },
    { target: "socials", at: "below", text: "Here are my social links." },
    {
      target: "stats",
      at: "below",
      text: "At a glance: case studies, roles, and tools I work with.",
    },
    {
      target: "featured",
      at: "below",
      reveal: true,
      text: "Selected work. Click a side card to flip through projects.",
    },
    { target: "nav-about", text: "More about me: experience, principles, and stack." },
    { target: "nav-projects", text: "All projects, with full case studies." },
    { target: "nav-contact", text: "Contact options." },
    { target: "nav-experience", text: "Jump to my experience." },
    { target: "nav-stack", text: "The tools in my stack." },
    { target: "email", text: "Here's my email." },
    { free: true, text: "That's the tour. Have a look around." },
  ] satisfies TourStep[],
};
