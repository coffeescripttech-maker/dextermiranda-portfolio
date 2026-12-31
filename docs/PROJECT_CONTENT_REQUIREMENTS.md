# Content Requirements — What Dexter Must Provide

Nothing below is invented. Items marked **Required** block truthful copy. Items marked **Optional** are enabled only when supplied.

## 1. Identity and contact

| Item | Requirement | Status |
|---|---|---|
| Full name / wordmark | "Dexter Miranda" (given). Confirm spelling and preferred wordmark. | Partly known |
| Email address | Required. Public contact email. | Missing |
| GitHub profile URL | Required for contact and project links. | Missing |
| LinkedIn profile URL | Required. | Missing |
| Other social profiles | Optional: X, Dribbble, behance, etc. Only verified. | Missing |
| Location and time zone | Optional. For a local-time display only. | Missing |
| Availability | Optional. Only if true, e.g. "Open to junior roles". | Missing |
| Resume / CV (PDF) | Optional. For About page download. | Missing |
| Domain | Optional. Needed for canonical URLs, OG, sitemap. | Missing |
| Portrait photo | Optional. 3:4, high resolution, no heavy filter. | Missing |

## 2. Homepage copy

| Item | Plan |
|---|---|
| Hero label | "SOFTWARE DEVELOPER / CREATIVE BUILDER" (from brief) |
| Hero headline | "Building thoughtful digital experiences through code and design." (from brief) |
| Hero intro | 2–3 sentences in Dexter's voice. Draft needed from Dexter or approved from a proposed draft. |
| CTAs | "View selected work" → `/projects` or `#work`; "Get in touch" → `/contact` |
| About preview | 80–120 word bio. Required: focus on software development, problem solving, frontend/backend, design awareness, learning. |
| Contact CTA | "Have an idea worth building?" (from brief) plus one line and contact links |

## 3. Projects (blocking the strongest section)

For **each** project, provide:

1. Project name.
2. Category (e.g. Web app, Tool, Website, API).
3. Short description (1–2 sentences).
4. Role (e.g. Solo developer, Frontend developer).
5. Contribution (what Dexter personally built).
6. Tech stack (confirmed only).
7. Live demo URL (if public).
8. GitHub repository URL (if public).
9. 2–5 genuine screenshots (desktop, ideally mobile too).
10. Case-study content (problem, objective, approach, implementation, technical decisions, features, challenges, solutions, verified outcomes).
11. What is verifiable (no metrics unless measured/known).

If no real projects are ready yet, the fallback is: mark the section "Project case studies coming soon" and ask for 2–3 best real projects. Do not display sample projects as completed work.

## 4. Skills (confirmed only)

Brief lists these as the target stack. Dexter must confirm which he actually uses.

- Frontend: React, Next.js, TypeScript, JavaScript, Tailwind CSS.
- Backend: Node.js, APIs, which databases (e.g. PostgreSQL, MySQL, MongoDB, Firebase, SQLite).
- Tools: Git, GitHub, VS Code, deployment platforms (e.g. Vercel, Netlify, Docker).
- Add anything else confirmed. No percentages or ratings.

## 5. Experience

For each role (employment or internship):

- Role title.
- Organization.
- Start and end dates (or "Present").
- Location or remote.
- 2–4 responsibility lines.
- Optional outcome or project highlights (only if true).

If there is no formal employment history yet, the Experience section can show education, volunteer work, or independent projects with the same fields, clearly labeled. Confirm which option applies.

## 6. About page

- Longer biography (150–250 words) → may be drafted for approval.
- Development philosophy: 3–5 short principles. Draft needs approval.
- Technical interests and current learning.
- Collaboration approach.
- Capabilities summary (matches confirmed skills).

## 7. Contact form (optional)

Default: no form. Contact page lists email, GitHub, LinkedIn, and a copy-email button.

If a form is requested, it needs:

- Resend API key → environment variable `RESEND_API_KEY`.
- Verified sending domain or a test address.
- Destination email address.
- Consent to process the form data.

Until those exist, no form is shipped. A fake submit is not acceptable.

## 8. Environment variables (when known)

| Variable | When |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | When a domain is available |
| `RESEND_API_KEY` | Only if contact form is approved |
| `CONTACT_TO_EMAIL` | Only if contact form is approved |

No variables are needed for the default static build.

## 9. Placeholder policy

Where content is missing, the UI shows a clearly marked placeholder (mono label such as "Content pending") and the data file holds `null` or an explicit `placeholder: true` flag. Links with no URL render as disabled text, never as dead anchors. Placeholders are tracked in one list so nothing ships accidental.
