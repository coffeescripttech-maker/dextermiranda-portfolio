> Superseded by `docs/DESIGN_SPEC.md` (2027-01-02). The current site follows the
> reference-led monochrome design described there. This file is kept for history only.

# Design System — Premium Editorial Minimalism

Status: Phase 1 proposal. Tokens will be implemented in `globals.css` in Phase 2.

## 1. Concept

The portfolio is set like a quiet architecture publication: warm paper, sharp black ink, hairlines, and very large serif type. The work (project screenshots) is the color. The interface adds almost none. The single accent is a muted olive used for small marks: active nav underline, focus ring, link hover, and one detail in the hero.

**One bold move:** the hero headline, set in Instrument Serif at large size, is the signature. Everything around it stays disciplined.

## 2. Color tokens

All values checked for light-mode contrast.

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F8F7F4` | Page background |
| `--paper-elevated` | `#FFFFFF` | Image frames, menu sheet |
| `--ink` | `#171717` | Headings, body |
| `--ink-muted` | `#6B6A66` | Secondary text (adjusted from #777777 for 5.3:1 contrast on paper) |
| `--rule` | `#E5E3DE` | Borders, dividers |
| `--accent` | `#4F5D3A` | Muted olive. Links hover, active mark, focus ring |
| `--accent-soft` | `#E9ECE2` | Subtle tag fill |
| `--surface-dark` | `#181818` | Footer, mobile menu, optional CTA band |
| `--on-dark` | `#F8F7F4` | Text on dark surface |
| `--on-dark-muted` | `#A8A6A0` | Secondary text on dark |
| `--rule-dark` | `#2E2E2E` | Dividers on dark |

Optional dark mode (only if approved): `--paper: #141413`, `--ink: #F2F1EE`, `--rule: #2A2A28`, accent lightened to `#A9B88A`. Theme toggle defaults to off, follows system.

Contrast checks (approx., WCAG 2.1):

- `#171717` on `#F8F7F4`: ~16:1. Pass.
- `#4F5D3A` on `#F8F7F4`: ~6.6:1. Pass for text and UI.
- `#6B6A66` on `#F8F7F4`: ~5.3:1. Pass for body text.
- `#A8A6A0` on `#181818`: ~7:1. Pass.

Rules: no gradients, no glow, no glass blur, no colored shadows. Shadow only for the mobile menu sheet and the optional sticky nav edge.

## 3. Typography

Loaded with `next/font/google`, self-hosted by Next.js, `display: swap`.

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | Instrument Serif | 400, italic 400 | Headlines, pull quotes, large project names |
| Body | DM Sans | 400, 500, 600 | Paragraphs, UI, buttons, nav |
| Metadata | IBM Plex Mono | 400, 500 | Labels with real information, dates, stack tags, case-study index |

Scale (fluid with `clamp`):

| Level | Size | Line-height | Tracking | Family |
|---|---|---|---|---|
| Hero | `clamp(2.75rem, 7.5vw, 7rem)` | 0.98 | -0.02em | Instrument Serif |
| H1 page title | `clamp(2.25rem, 5vw, 4.5rem)` | 1.02 | -0.015em | Instrument Serif |
| H2 section | `clamp(1.875rem, 3.6vw, 3.25rem)` | 1.06 | -0.01em | Instrument Serif |
| H3 project | `clamp(1.5rem, 2.4vw, 2.25rem)` | 1.1 | -0.005em | Instrument Serif |
| Lead | `clamp(1.125rem, 1.4vw, 1.375rem)` | 1.5 | 0 | DM Sans |
| Body | `1rem` (17px at md) | 1.65 | 0 | DM Sans |
| Small | `0.875rem` | 1.55 | 0 | DM Sans |
| Label | `0.75rem` | 1.4 | 0.08em, uppercase | IBM Plex Mono |

Line length: body max `62ch`; lead max `54ch`; hero headline line length controlled by manual line breaks at desktop only where it does not hurt mobile.

Labels: uppercase mono only where it marks real structure (section number, role, date, stack). Avoid a label above every heading.

## 4. Spacing and grid

- Base unit: 4px. Space scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Container: max-width 1440px, gutter 20px (mobile), 32px (tablet), 56px (desktop), 80px (wide).
- 12-column grid at `lg+`; 6 columns at `md`; 4 columns at `sm`.
- Section padding: `clamp(5rem, 10vw, 10rem)` vertical.
- Editorial rule: every section starts with a hairline top border spanning the container, with the section number and name in mono at left. This is structure, not decoration.
- Alignment: left aligned throughout. No centered headings except possibly the closing CTA on mobile.

## 5. Components

- **Buttons:** rectangular with 2px radius. Primary: ink fill, paper text. Secondary: transparent with 1px rule border, ink text. Hover: accent underline or subtle background shift. Min height 44px. Visible focus ring: 2px accent offset 2px.
- **Links (inline):** underline with offset, accent on hover. External links get `rel="noopener noreferrer"`, not an arrow emoji.
- **Tags:** mono 12px, `accent-soft` background, 2px radius, no pills. Stack tags sit in a single wrapped row.
- **Project showcase:** full-bleed image inside container, 1px rule border, optional hover scale 1.01 over 600ms (disabled under reduced motion). Meta row below in a 12-col split.
- **Screenshot frame:** 16:10 ratio, paper-elevated background, 1px rule. Placeholder state uses a mono label "Screenshot pending" — never a fake UI.
- **Timeline item:** mono date column (3 cols), role/org/responsibility (9 cols), hairline between items.
- **Navbar:** sticky top, paper background with hairline bottom on scroll. Wordmark in Instrument Serif or DM Sans medium (decide in Phase 3). Active state: accent dot or underline. Mobile: menu button opens full-height sheet with large serif links, focus trap, Esc to close.
- **Footer:** dark surface. Wordmark, 3 link columns at most, socials with Lucide icons, copyright, Back to top.

## 6. Motion

Library: Motion for React. Client components only where needed.

| Moment | Behavior | Duration / easing |
|---|---|---|
| Hero entrance | One orchestrated load: label, headline lines, intro, CTAs. Plays once. | 500–700ms, ease-out, 60ms stagger |
| Section reveals | Opacity 0→1, y 12px→0, once, threshold 20% | 400ms ease-out |
| Hover (links, buttons, images) | Color/underline/scale 1.01 | 150–250ms |
| Mobile menu | Sheet slide/fade in | 250ms; 150ms out |
| Page transitions | None or simple fade on route change (decide after measuring) | — |

Reduced motion: all reveals render in final state immediately. No parallax. No scroll hijacking. No custom cursor.

## 7. Iconography

Lucide React, 16–20px, stroke 1.5. Icons only inside controls with a visible or accessible label. External-link icon only in project link rows (labeled). No emoji icons.

## 8. Imagery

- Project screenshots: 1600×1000 or wider, WebP/AVIF via `next/image`, explicit width/height, `sizes` set per layout.
- Portrait: optional, 3:4, neutral tone, no heavy filter.
- OG image: 1200×630, generated from paper/ink/serif system once content is final.
- Favicon: simple "DM" monogram in ink on paper.

## 9. Accessibility baseline

- Semantic landmarks: header, nav, main, section with `aria-labelledby`, footer.
- Skip-to-content link first in tab order.
- Headings in order. One `h1` per page.
- Visible focus ring on all interactive elements.
- Mobile menu: focus trap, Esc close, return focus to button.
- Touch targets ≥ 44×44px.
- All images have meaningful alt text; decorative images `alt=""`.
- `prefers-reduced-motion` respected globally.
- Text contrast meets 4.5:1.

## 10. What to avoid (design anti-patterns for this project)

- Warm cream + terracotta palette (the default AI tell). Our paper is neutral-warm `#F8F7F4`, accent is olive.
- All-caps eyebrow labels repeated above every section heading.
- Rounded card walls with identical soft shadows.
- Dark mode as the default look.
- Middle-dot meta strings on every project ("React · TypeScript · Node").
- Arrows appended to every link label.
- Fake terminal windows as decoration.
