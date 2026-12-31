# Implementation Plan — Phased Roadmap

Status: Phase 4 complete. Phase 5 (quality assurance) is next.

## Phase 1 — Discovery and Planning (done)

- Inspected workspace, Node, npm, Python, git state.
- Found 5 of 7 skills installed and readable. Found 2 missing.
- Ran ui-ux-pro-max design system and typography searches. Rejected parts that conflict with the brief.
- Wrote `docs/PROJECT_OVERVIEW.md`, `docs/DESIGN_SYSTEM.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/PROJECT_CONTENT_REQUIREMENTS.md`.
- No application files created.

## Phase 2 — Foundation (done)

Result: Next.js 16.5.3, React 19.3.1, TypeScript strict, Tailwind CSS v4, motion, lucide-react. Fonts and tokens are set in `globals.css` and `layout.tsx`. Navbar, MobileMenu, Footer, and BackToTop exist. Typed data files are placeholder-safe. `tsc --noEmit`, `npm run lint`, and `npm run build` pass. `next start` returned 200 on `/`.

Note: `cacheComponents` is on, so request-time values such as `new Date()` cannot run during prerender. The copyright year is stored in `site.ts` instead.

1. Initialize Next.js (App Router, TypeScript strict, Tailwind CSS v4, ESLint) in the project root. Keep `prompt.txt`, `skills-lock.json`, `.agents/`, and `docs/`.
2. Configure `next/font` for Instrument Serif, DM Sans, IBM Plex Mono.
3. Define design tokens and base type styles in `globals.css`.
4. Add `src/types/index.ts` and typed data files with placeholder-safe shapes: `site.ts`, `navigation.ts`, `projects.ts`, `skills.ts`, `experience.ts`.
5. Build `layout.tsx` with metadata defaults, skip link, Navbar shell, Footer shell.
6. Add `.gitignore`, README skeleton, `public/` folders.
7. Run `npm run dev` and verify the server starts and the shell renders.
8. Checks: `npx tsc --noEmit`, `npm run lint`, `npm run build`.

Exit criteria: clean build, tokens visible on a test page, typed data compiles.

## Phase 3 — Homepage (done)

Result: Hero, About preview, Featured projects, Expertise, Experience, and Contact CTA are built and composed in `src/app/page.tsx`. Hero uses one staggered entrance; sections use a subtle once-only reveal. Draft copy for the hero intro, about preview, and contact CTA is marked `draft: true` in `src/data/site.ts`. Projects, skills, and experience show visible placeholders. Checked at 390, 768, and 1440 widths with Chrome: no horizontal overflow. `tsc --noEmit`, `npm run lint`, and `npm run build` pass. `@playwright/test` is installed as a dev dependency; no test files yet.

Original plan:

1. Navbar (desktop + mobile menu with focus trap and Esc).
2. Hero: label, large serif headline, intro, two CTAs, optional portrait slot.
3. About preview with link to `/about`.
4. Featured projects: large editorial showcases with placeholder-safe screenshot frames.
5. Expertise: three plain columns.
6. Experience timeline.
7. Contact CTA.
8. Footer with back-to-top.
9. Add `Reveal` client component for subtle scroll-in, disabled under reduced motion.
10. View the rendered page at 375, 768, 1024, 1440 widths and fix issues.

Skills for this phase: frontend-design, vercel-react-best-practices, ui-ux-pro-max (responsive), web-design-guidelines (quick accessibility check).

## Phase 4 — Secondary pages (done)

Result: `/about`, `/projects`, `/projects/[slug]`, `/contact`, and `not-found` are built. Case study template renders all required blocks and was verified with a temporary sample entry that was removed afterward. SEO: per-page metadata and canonicals, Person JSON-LD on About, `sitemap.xml`, `robots.txt`, and `icon.svg`. Contact uses direct links only; no form. The `[slug]` route uses a sentinel param (`no-projects-yet`) because Cache Components requires at least one static param at build time. Draft copy lives in `src/data/about.ts` and `src/data/contact.ts` (`draft: true`). Checked at 1440 and 390 widths: no overflow; unknown slugs and `/nope` return 404. `tsc --noEmit`, `npm run lint`, and `npm run build` pass.

Note: canonical, sitemap, and robots URLs fall back to `http://localhost:3000` until `site.url` or `NEXT_PUBLIC_SITE_URL` is set.

Original plan:

- `/about`: bio, philosophy, interests, capabilities, collaboration, resume slot.
- `/projects`: editorial gallery.
- `/projects/[slug]`: reusable case-study template with the 14 required blocks. `generateStaticParams` from data. Placeholder page returns 404 if slug unknown (default).
- `/contact`: intro, email with copy button, GitHub, LinkedIn. Form only if approved with Resend.
- `not-found.tsx`: custom 404.
- SEO: per-page metadata, Open Graph, sitemap, robots, favicon, JSON-LD Person.

## Phase 5 — Quality assurance

- Request permission to install `e2e-playwright-testing` and `testing-best-practices` skills, then read them and follow them for test layout.
- If skills are not installed: set up Playwright directly and keep tests organized under `tests/e2e/`.
- Tests: homepage render, navigation and active state, routes, project links, mobile menu open/close/Esc/focus return, contact validation (only if form exists), keyboard path, responsive no-overflow at 375 and 1440.
- Run `npm run lint`, `npx tsc --noEmit`, `npm run build`, Playwright.
- Accessibility review using web-design-guidelines `references/command.md`.
- Lighthouse on production build if available. Report measured results only, or say not measured.

## Phase 6 — Final polish

- Apply impeccable critique rubric and frontend-design self-review.
- Review type scale, spacing rhythm, alignment, hierarchy, accent use, project presentation.
- Remove decoration that does not serve content.
- Fix issues found. Re-run the affected checks.

## Phase 7 — Deployment

- Initialize git, add meaningful commits (only when asked).
- README with setup, scripts, content editing guide, deployment steps.
- Vercel: import repo, set env vars if any, verify production build.
- Document Search Console verification after domain is known.
- No analytics unless requested with privacy considered.

## Open decisions for Dexter

1. Approve Phase 2 start.
2. Provide contact links, real projects with screenshots, experience, confirmed skills.
3. Dark mode toggle: yes or no? Default plan: no.
4. Contact form with Resend or direct email only? Default plan: direct email only.
5. Install the two missing test skills? Commands:
   - `npx skills add AsyrafHussin/agent-skills --skill e2e-playwright-testing`
   - `npx skills add AsyrafHussin/agent-skills --skill testing-best-practices`
6. Domain (for canonical URLs and OG).

## Recommended next step

Approve Phase 1 and Phase 2. Send answers to the open decisions and any real content you have. Phase 2 can start the foundation with placeholders while content is collected.
