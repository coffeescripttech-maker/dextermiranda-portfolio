# Design Specification — Dexter Miranda Portfolio

Reference: <https://bryllim.com/> (inspected: home, /projects, /experience, /stack, plus
nav links to /blog, /certifications, /recommendations, /affiliations). Analysis date:
2027-01-02. The reference is used only for layout, typography, color, spacing, and
interaction patterns. No text, branding, or personal data is copied.

---

## Phase 1 — Reference Analysis

### 1. Overall impression

A quiet, dense, editorial-precision portfolio. White page, black ink, hairline grey
rules, tiny monospaced metadata, and a narrow reading column. The page is almost
monochrome; color is used for almost nothing. Personality comes from the proportions
(tiny labels against generous whitespace), the dot-pattern halftone backdrop, and one
bold interaction (a fanned card deck of featured projects).

### 2. Layout and navigation

| Screen | Behavior |
|---|---|
| ≥1024px | Fixed left sidebar, 14rem wide, inside a centred 59rem frame. Leftover width is split into equal rails. Sidebar: wordmark, 3 link groups (icons, plain links, plain links with an active `→`), live status + chat, theme/sound controls, "reach me at" + email. |
| <1024px | Sticky top bar, white at 90% with blur and hairline bottom. Wordmark left, menu icon right. Full-screen white menu with grouped mono links. |
| Main column | Single column, `max-w-2xl` (42rem / 672px) with 1.5rem side padding. No grids wider than this column except the full-bleed card deck. |
| Backdrop | Two fixed monochrome dot fields: top-right (65vw × 70vh, 13px grid, opacity .16) and bottom-left (55vw × 60vh, 9px grid, opacity .13), each faded with a radial mask. A horizontal dot strip separates major blocks. |

### 3. Typography

| Role | Face | Size / treatment |
|---|---|---|
| Body | Geist (sans) | 13–15px, line-height 1.6–1.95, gray-600 for copy, ink for titles |
| Metadata, nav, chips, links | Geist Mono | 9–13px, uppercase only for micro-labels (9–11px, wide tracking) |
| Display (wordmark, page titles, section headings, project names, stats) | Geist Pixel (falls back to mono) | wordmark 14–15px; page title ~30–36px; section heading 14px gray-400 ("01 — blog"); card title 16px |
| Quotes | Source Serif 4 | 13.5px relaxed (only on the recommendations section) |

Recurring type patterns: section heading row `01 — name` (left) + mono uppercase link
`all projects →` or `view all →` (right); rows of "value + tiny uppercase label";
intro copy with unusually open line-height (1.95–2.15).

### 4. Color

| Token | Value | Use |
|---|---|---|
| Background | `#ffffff` (white; `#fafafa` for hover rows and icon wells) | page, cards |
| Ink | `#0a0a0a` | text, dark pills, primary buttons |
| Grey 100–700 | Tailwind neutral scale (`#f5f5f5` → `#404040`) | borders `#e5e5e5`, muted text `#737373`, faint text `#a3a3a3` |
| Selection | black background, white text | text selection |
| Accent | essentially none (one rare red `#e0584f`) | — |

Dark mode exists behind a toggle on the reference; it is off by default.

### 5. Spacing and rhythm

- Page header: `pt-20 pb-16` (80/64px), heading, lead paragraph, then content.
- Home sections: `py-14` (56px); heading row `mb-8`; divider blocks `border-y` with
  `divide-y` rows at `py-5` / `py-2.5`.
- Cards: `rounded-xl`/`rounded-2xl`, `border border-gray-200`, `bg-white`, padding
  `p-4`–`p-5`. Shadows appear only on hover or on the stacked deck.
- Chips: `rounded-md border border-gray-200 bg-white px-2.5 py-1 font-mono text-[12px]`.
- Micro pills: `rounded-full`, 9px mono uppercase; filled ink or grey outline.

### 6. Section structure (home, in order)

1. Hero — two-column grid (`18rem` photo + text). Name (pixel), two short intro
   paragraphs, social links pinned to bottom in mono.
2. Compact 3-column strip with dividers (affiliations) and a stat strip
   (value in pixel + mono uppercase label).
3. Dot strip divider.
4. Featured item.
5. Numbered sections, each with heading row + right "all … →" link:
   blog (list rows), projects (fanned card deck), experience (year / role / company
   rows) + Stack chips, certifications (3 cards), recommendations (3 quote cards),
   affiliations, github.
6. "Say hello" contact block: label, pixel heading, copy, email box with Copy
   button, "Open mail app" button.

Subpages (/projects, /experience, /stack) reuse the header pattern: pixel lowercase
title ("projects", "experience", "tech stack"), lead paragraph, then dense content:
project cards (`rounded-2xl` bordered, dark + outline badges, 48px icon tile, title,
one-line description, links), timeline entries with company + role + bullets + skill
chips, and chip groups with mono uppercase group labels.

### 7. Interactions and motion

- One page-load sequence: fade-up 12px, 0.7s `cubic-bezier(0.16, 1, 0.3, 1)`,
  50–400ms staggered delays. No scroll-triggered reveals on the reference.
- Micro transitions: 200ms color/border/opacity on links and buttons.
- Card deck: centre card lifted with a soft shadow; side cards rotated ±16° and
  shifted ±40%; clicking a side card brings it to the centre; only the centre card's
  links are clickable; hover lifts and de-rotates side cards.
- Copy email button with a "Copied" state.
- Smooth scrolling, reduced-motion respected.

---

## Phase 2 — Design Adaptation for Dexter Miranda

### 1. Design tokens

| Token | Value | Notes |
|---|---|---|
| `--bg` | `#ffffff` | page background |
| `--ink` | `#0a0a0a` | text, pills, buttons |
| `--g50` | `#fafafa` | icon wells, hover rows |
| `--g100` | `#f5f5f5` | hairlines inside cards |
| `--g200` | `#e5e5e5` | primary hairline |
| `--g300` | `#d4d4d4` | dashed chip border |
| `--g400` | `#a3a3a3` | faint labels |
| `--g500` | `#737373` | muted text, meta |
| `--g600` | `#525252` | body copy on white |
| `--g700` | `#404040` | strong body |
| `--accent` | `#4f5d3a` (olive, existing brand) | only: focus ring, live status dot, text selection is ink/white |

Type (three cuts, all self-hosted via `next/font/google`):

| Role | Face | Usage |
|---|---|---|
| Body | Geist | 13–15px copy, line-height 1.65 |
| Mono | Geist Mono | labels (11px uppercase), nav, chips, meta, links, year ranges |
| Display | Geist Pixel | wordmark, page titles, project names, section indices, stats, card titles |

Type scale: page title 30px / 36px at `sm`; section index 14px gray-400; lead 14px
gray-600 max 56ch; body 13.5–14.5px; micro label 10–11px uppercase tracking-wider.
Line-height 1.65 body, 1.8 for intro copy.

### 2. Layout

```
≥1024px                                        <1024px
┌───────────┬────────────────────────────┐     ┌──────────────────────────┐
│ rail      │  ┌──────────────────────┐  │     │ Dexter Miranda     ☰     │ sticky
│ ┌───────┐ │  │ main column 42rem    │  │     ├──────────────────────────┤
│ │sidebar│ │  │ px-6                 │  │     │ content max-w-2xl px-6   │
│ │14rem  │ │  │                      │  │     │                          │
│ │name   │ │  │ hero / work / …      │  │     │ same sections, stacked   │
│ │nav    │ │  │                      │  │     │                          │
│ │status │ │  └──────────────────────┘  │     │                          │
│ │email  │ │  rail                      │     │                          │
│ └───────┘ │                            │     │                          │
└───────────┴────────────────────────────┘     └──────────────────────────┘
```

- Frame: 59rem; `--site-rail = max(0px, (100vw - 59rem) / 2)`; sidebar at `left: rail`;
  main and footer get `padding-inline: rail + 14rem` (left) and `rail` (right).
- Fixed dot fields top-right and bottom-left, identical rhythm to the reference.
- Sidebar groups:
  1. Icon links with routes: Home, About, Projects, Contact. Active route shows `→`
     in place of the icon and ink text.
  2. Hairline fade. Plain mono section links: Selected work (`/#work`), Experience
     (`/#experience`), Stack (`/#stack`).
  3. Pinned bottom: status pulse dot + availability, location, "For work, collabs &
     everything else, reach me at", email link with mail icon.
  No theme toggle, no sound toggle, no chat (not part of this site).
- Mobile: sticky top bar (name + menu); full-screen menu with the same groups,
  16px mono links, email at the bottom, focus trap, Esc to close.

### 3. Content mapping (own identity, sample data kept clearly marked)

| Reference element | Dexter Miranda version |
|---|---|
| Portrait photo with dissolve | 18rem square tile: halftone dot field behind, cutout portrait (`/images/profile-halftone.webp`, from `assets/profile-halftone.webp`) on top with `.profile-fade` mask (fades bottom and corners into the dots). Alt = site name. |
| Name + two intro paragraphs + socials | Name in Geist Pixel; two paragraphs from `hero.paragraphs`; socials in mono (GitHub ↗, LinkedIn ↗, Email). |
| Affiliation strip | Removed (no affiliations data). |
| Stats strip | Three factual counts computed from data: case studies, roles, tools in the stack. Each links to the matching section. |
| 01 — blog | Not built (no posts). |
| 02 — projects deck | "01 — selected work": fanned deck of the 3 featured projects with the same interaction. Badges = category (ink pill) + year + "Case study" outline pills. Icon tile = monogram initials. Links: "read case study →" + "site ↗". |
| 03 — experience rows | "02 — experience": year / role / organisation rows + "full history →" to `/about#experience`. |
| Stack chips | Same block inside the experience section: "Stack" + "view all →" (`/about#stack`), all confirmed tools as chips. |
| Say hello | "Get in touch" label, "Say hello" heading, `contactCta.body`, email box with Copy, "Open mail app", extra links (contact page, socials). |
| Guided cursor tour ("Want a quick tour?") | Home only, desktop with fine pointer and no reduced motion. First visit in a browser session: a centred card asks before touring; after that a replay pill ("take the tour again" + dismiss) sits at the bottom centre of the content column. On tour, a hand-drawn-feel arrow with a typed speech bubble visits the hero name, socials, stats, selected work deck, then the sidebar links and email. `?tour` starts it at once. Copy and steps live in `src/data/tour.ts`; targets use `data-guide` attributes. |
| Minimal footer | Hairline, mono `© 2026 Dexter Miranda`, "Back to top ↑". No dark footer. |
| /projects | Pixel title "projects", lead, project cards with cover image, badges, monogram tile, summary, stack chips, case-study + site/source links. |
| /projects/[slug] | `← all projects` link, title, intro, meta block (role, contribution, stack), cover image, then hairline-separated sections with mono uppercase labels: Overview, The problem, Objectives, My role, Technology stack, Architecture and technical decisions, Design and development process, Key features, Challenges and solutions, Verified outcomes, Screenshots, Live demo and source code. |
| /experience + /stack | Combined on `/about`: bio, "experience" timeline (dates, role, organisation, summary, responsibilities), "principles", "interests", "stack" chip groups + resume state, "collaboration". |
| /contact | Pixel title "contact", lead, say-hello block (email box + Copy + Open mail app), availability/location mono line, social rows as bordered cards, note that no form is used. |

### 4. Component inventory

- `layout/Navbar.tsx` — sidebar + mobile bar + state (client).
- `layout/MobileMenu.tsx` — full-screen menu (client, focus trap, Esc).
- `layout/Footer.tsx`, `layout/BackToTop.tsx`.
- `sections/Hero.tsx` — portrait tile (halftone field + faded photo), name, paragraphs, socials, stats strip.
- `sections/SelectedWork.tsx` — heading row + `projects/ProjectDeck.tsx` (client).
- `sections/Experience.tsx` — experience rows + stack chips.
- `sections/ContactCTA.tsx` — say-hello block using `ui/CopyEmail.tsx`.
- `projects/ProjectCard.tsx` — card for `/projects`.
- `projects/ProjectDetails.tsx` — case study sections.
- `ui/PageIntro.tsx`, `ui/SectionHeading.tsx`, `ui/BrandIcons.tsx`, `ui/CopyEmail.tsx`.
- `tour/GuideTour.tsx` — guided cursor tour on the home page (client), steps and lines from `data/tour.ts`.

Delete unused old components: `motion/Reveal.tsx`, `ui/Button.tsx`,
`ui/PageHeader.tsx`, `ui/SectionHeader.tsx`, `projects/ProjectGrid.tsx`,
`sections/AboutPreview.tsx`, `sections/Expertise.tsx`, `sections/FeaturedProjects.tsx`.

### 5. Motion

- Load sequence only (hero + page intro): fadeUp 12px → 0, 0.7s
  `cubic-bezier(0.16, 1, 0.3, 1)`, 60ms stagger, CSS only, `prefers-reduced-motion`
  disables it.
- Hover: color/border/background 200ms; deck transitions 500ms
  `cubic-bezier(0.22, 1, 0.36, 1)`.
- Deck: click, Enter/Space on side cards; arrow keys Left/Right move focus/centre;
  only the centre card's links are clickable; reduced motion keeps the same states
  without transitions.
- Guided cursor tour (home only, desktop, fine pointer, no reduced motion): cursor glides on a
  bowed path with a small human overshoot, speech bubble types at a human pace, targets
  get a hover highlight. Esc stops the tour; mobile menu, touch and reduced motion hide it.
- Smooth scroll (`scroll-behavior: smooth`, `scroll-padding-top: 4.5rem`).
- No scroll-triggered reveal animations, no parallax, no fake terminals.

### 6. Accessibility baseline

- One `h1` per page, ordered headings, landmarks, skip link.
- Visible focus ring: 2px `--accent` outline, offset 2px on white; ink ring inside
  dark pills/buttons.
- Deck cards: inactive cards are buttons with `aria-label="Show <project>"`; centre
  card exposes its real links.
- Mobile menu: dialog role, focus trap, Esc, focus returns to the menu button.
- Touch targets ≥ 40px where practical; mono micro-labels are never the only label.
- Contrast: gray-500 on white ≥ 4.5:1 for text; gray-400 only for decorative or
  redundant labels, never sole content.
- `prefers-reduced-motion` disables all animation and transitions.

### 7. Avoid

- Warm cream/terracotta default, dark neon accent, broadsheet hairlines with
  serif display, identical soft-shadow card walls, gradient washes, all-caps eyebrows
  over every heading, fake app-store badges, copied text or invented metrics.
- Sample content stays marked `SAMPLE` in data files; links use `example` domains.
