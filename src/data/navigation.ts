import type { NavItem } from "@/types";

/** Main routes shown in the sidebar and mobile menu. */
export const navigation: NavItem[] = [
  { label: "Home", href: "/", exact: true },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

/** Home page sections shown as plain links under the main routes. */
export const sectionNavigation: NavItem[] = [
  { label: "Selected work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Stack", href: "/#stack" },
];
