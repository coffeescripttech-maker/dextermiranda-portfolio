export type WithPlaceholder<T> = T & {
  /** True when the content is a visible placeholder, not real work. */
  placeholder: boolean;
};

export interface NavItem {
  label: string;
  href: string;
  /** Match only an exact pathname, not child routes. */
  exact?: boolean;
}

export interface SocialLink {
  label: string;
  href: string | null;
  icon: "github" | "linkedin" | "mail" | "twitter";
}

export interface SiteConfig {
  name: string;
  roleLabel: string;
  email: string | null;
  url: string | null;
  location: string | null;
  timeZone: string | null;
  /** Example: "Open to new roles". Null when not confirmed. */
  availability: string | null;
  resumeUrl: string | null;
  /** Update by hand each year; avoids request-time reads during prerender. */
  copyrightYear: number;
  socials: SocialLink[];
}

export type ProjectCategory =
  | "Web application"
  | "Website"
  | "Tool"
  | "API"
  | "Mobile"
  | "Other";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  objectives: string[];
  role: string;
  contribution: string;
  stack: string[];
  technicalDecisions: { title: string; body: string }[];
  process: { title: string; body: string }[];
  features: { title: string; body: string }[];
  challenges: { challenge: string; solution: string }[];
  /** Only verifiable outcomes. Empty when none are known. */
  outcomes: string[];
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  /** One-line summary used in lists and metadata. */
  summary: string;
  /** Longer introduction for the case study header. */
  intro: string;
  role: string;
  contribution: string;
  stack: string[];
  year: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  featured: boolean;
  placeholder: boolean;
  screenshots: ProjectScreenshot[];
  caseStudy: CaseStudy | null;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
  /** Items in this group are only shown when confirmed. */
  confirmed: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  start: string;
  end: string | null;
  location: string | null;
  summary: string | null;
  responsibilities: string[];
  placeholder: boolean;
}

export interface ProcessStep {
  index: string;
  title: string;
  body: string;
}
