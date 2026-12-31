# Project Overview — Dexter Miranda Portfolio

Status: Phase 1 (Discovery and Planning) complete. No application code written yet.

## 1. Goal

Build a premium, editorial developer portfolio for Dexter Miranda. The site must show who he is, what he can build, why his work is valuable, and how to contact him.

Target audience:

1. Recruiters and hiring managers.
2. Potential clients and business owners.
3. Software teams and collaborators.

Success means the site feels custom-designed, not templated. Visual quality, usability, technical reliability, and truthful content all count.

## 2. Truth rules

- Do not invent jobs, dates, clients, projects, metrics, testimonials, certifications, or skills.
- Use clearly marked placeholders until Dexter supplies real content.
- Mark placeholder projects and screenshots in the UI and data. Never show them as finished work.
- Only list confirmed technologies. No fake skill percentages.
- A contact form ships only when it really submits. Otherwise the contact page uses direct contact paths (email, GitHub, LinkedIn).

## 3. Environment (inspected 2026-12-31)

| Item | Result |
|---|---|
| Workspace | Empty except `prompt.txt`, `skills-lock.json`, and `.agents/skills/` |
| Git | Not initialized |
| Node.js | v24.19.0 |
| npm | 11.17.0 |
| Python | 3.11.9 (needed by ui-ux-pro-max search script) |
| Chrome | Installed |
| Existing app files | None. No files will be overwritten. |

## 4. Skills

### Installed and readable

| Skill | Source | Status | Phase 1 use |
|---|---|---|---|
| frontend-design | anthropics/skills | Read | Aesthetic direction and design principles |
| ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill | Read; search script run | Ran `--design-system` and `--domain typography` |
| web-design-guidelines | vercel-labs/agent-skills | Read | Planned for accessibility and UI review (Phase 5) |
| vercel-react-best-practices | vercel-labs/agent-skills | Read | Planned for architecture and performance (Phase 2–3) |
| impeccable | pbakaus/impeccable | Read | Planned for critique and polish (Phase 6) |

These five skills are listed in Freebuff's skill registry and can be loaded with the `skill` tool.

### Missing

| Skill | Source | Found by `npx skills find` | Install command |
|---|---|---|---|
| e2e-playwright-testing | AsyrafHussin/agent-skills | Installed | `npx skills add AsyrafHussin/agent-skills --skill e2e-playwright-testing` |
| testing-best-practices | AsyrafHussin/agent-skills | Installed | `npx skills add AsyrafHussin/agent-skills --skill testing-best-practices` |

Both skills are now installed under `.agents/skills/` and their SKILL.md files were read. Playwright itself is not installed yet (Phase 5).

### Note on ui-ux-pro-max output

The `--design-system` search returned "Liquid Glass" style with a gold accent and Playfair Display / Inter. That conflicts with the brief's pinned direction (no glassmorphism, muted olive accent, Instrument Serif + DM Sans + IBM Plex Mono). The brief wins. The typography search confirmed only the general serif + sans + mono pattern, which matches the brief. No generated values were copied blindly.

## 5. Visual direction: Premium Editorial Minimalism

- Warm paper background, near-black ink, one muted olive accent, hairline rules.
- Large Instrument Serif headlines with tight leading. DM Sans for body. IBM Plex Mono for small metadata.
- Asymmetric editorial grid. Large project showcases, not a grid of identical cards.
- One memorable moment. Candidate: the hero headline at very large scale with a single thin rule and the available-role label set in mono. Everything else stays quiet.
- No gradients, glow, glass, heavy shadows, rounded card walls, or decorative blobs.
- No tracked-out ALL-CAPS label above every heading, no "→" on every link, no middle-dot meta strings everywhere. These read as generated defaults. Use mono labels only where they carry real information (section index, role, stack, date).

## 6. Technology stack (planned)

- Next.js (latest stable, App Router) + React + TypeScript strict mode.
- Tailwind CSS v4 with CSS design tokens.
- Motion for React, small use only (hero entrance, mobile menu, subtle reveals). Respect `prefers-reduced-motion`.
- Lucide React icons.
- `next/font` for Instrument Serif, DM Sans, IBM Plex Mono.
- `next/image` for project screenshots.
- shadcn/ui only if a needed primitive (dialog, sheet) justifies it.
- No database, auth, or CMS. Content lives in typed local data files.
- Contact form (if built): Next.js Route Handler + Resend. Needs API key and verified sending domain from Dexter.

## 7. Architecture (planned)

```text
src/
  app/
    layout.tsx          fonts, metadata, Navbar, Footer, skip link
    page.tsx            home (server component)
    globals.css         tokens, base type, utilities
    about/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    contact/page.tsx
    not-found.tsx
    sitemap.ts
    robots.ts
    api/contact/route.ts   only if Resend is approved
  components/
    layout/   Navbar, Footer, MobileMenu
    sections/ Hero, AboutPreview, FeaturedProjects, Expertise, Experience, ContactCTA
    projects/ ProjectCard, ProjectGrid, ProjectDetails, ProjectScreenshot
    motion/   Reveal (client, minimal)
    ui/       Button, Tag, SectionHeader, CopyEmail
  data/       projects.ts, skills.ts, experience.ts, navigation.ts, site.ts
  lib/        utils.ts, seo.ts
  types/      index.ts
public/
  images/  projects/  icons/  resume/
docs/
```

Server components by default. Client components only for: mobile menu, theme toggle (if approved), copy-email, Reveal wrapper, and any form.

## 8. Homepage wireframe (desktop)

```text
+------------------------------------------------------------------+
| DEXTER MIRANDA              Home About Projects Experience Contact|
+------------------------------------------------------------------+
|  SOFTWARE DEVELOPER / CREATIVE BUILDER                            |
|                                                                  |
|  Building thoughtful                                             |
|  digital experiences                                             |
|  through code and design.                                        |
|                                                                  |
|  Short intro (max 62ch), left aligned.                           |
|  [ View selected work ]   [ Get in touch ]                       |
|                                                                  |
|  (right column, optional: portrait or empty space + mono note)   |
+------------------------------------------------------------------+
| 01  ABOUT                                                         |
|     Two-column: short bio on left (5 cols), 3 focus lines on right|
|     [ Read about Dexter ]                                        |
+------------------------------------------------------------------+
| 02  SELECTED WORK                                                 |
|     Large project 1: full-width screenshot, then meta row:       |
|     name / category / role / stack / description / links         |
|     Large project 2: reversed, narrower image offset right       |
|     Large project 3: full-width                                    |
+------------------------------------------------------------------+
| 03  EXPERTISE                                                     |
|     Three columns: Frontend / Backend / Tools. Plain text lists.  |
+------------------------------------------------------------------+
| 04  EXPERIENCE                                                    |
|     Timeline list: date (mono) | role, org, responsibility       |
+------------------------------------------------------------------+
|  Have an idea worth building?                                     |
|  Email (copy)  ·  Get in touch                                    |
+------------------------------------------------------------------+
| DEXTER MIRANDA   links   socials   © 2026   Back to top          |
+------------------------------------------------------------------+
```

Mobile: single column. Nav collapses to a menu button that opens a full-height sheet. Project meta stacks under the image. No horizontal scroll at 375px.

## 9. Page map

| Route | Purpose |
|---|---|
| `/` | Hero, about preview, featured projects, expertise, experience, contact CTA |
| `/about` | Bio, philosophy, interests, capabilities, collaboration, resume |
| `/projects` | All projects in editorial layout. No filter unless project count needs it. |
| `/projects/[slug]` | Case study with the 14 required blocks |
| `/contact` | Intro, email, GitHub, LinkedIn, optional form |
| `not-found` | Custom 404 |
| `/sitemap.xml`, `/robots.txt` | SEO |

## 10. Risks and constraints

- Content gaps block truthful copy. The placeholder system must make every gap visible.
- No real project screenshots yet. Layout must work with an honest placeholder frame until assets arrive.
- Contact form cannot be "working" without an email provider. Default plan: direct email + copy button; add Resend only when approved.
- Missing two skills affects Phase 5. Need permission to install.
- Playwright browser download can be large. Check before installing.
