import type { Project } from "@/types";

/**
 * SAMPLE DATA — the three projects below are fictional samples, with mockup
 * screenshots, added so the portfolio can be previewed before real work is
 * supplied. Replace them with real projects, or delete the entries to return
 * to the empty "Project screenshots pending" state.
 *
 * Links use example addresses on purpose. Do not ship these entries.
 *
 * Template:
 * {
 *   slug: "project-slug",
 *   name: "Project name",
 *   category: "Web application",
 *   summary: "One sentence.",
 *   intro: "Short intro for the case study header.",
 *   role: "Solo developer",
 *   contribution: "What Dexter built.",
 *   stack: ["Next.js", "TypeScript"],
 *   year: "2026",
 *   liveUrl: null,
 *   repoUrl: null,
 *   featured: true,
 *   placeholder: false,
 *   screenshots: [{ src: "/projects/slug/home.webp", alt: "Home screen", width: 1600, height: 1000 }],
 *   caseStudy: { overview: "", problem: "", objectives: [], role: "", contribution: "", stack: [],
 *     technicalDecisions: [], process: [], features: [], challenges: [], outcomes: [] },
 * }
 */
export const projects: Project[] = [
  /* ----------------------------- SAMPLE 1 ----------------------------- */
  {
    slug: "lumen-ledger",
    name: "Lumen Ledger",
    category: "Web application",
    summary:
      "A calm personal finance dashboard that turns scattered accounts into one clear monthly picture.",
    intro:
      "Lumen Ledger brings balances, budgets, and transactions into a single readable view, so people can see where their money is going without a spreadsheet.",
    role: "Solo developer",
    contribution:
      "Product design, database schema, API, frontend, and deployment.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    year: "2026",
    liveUrl: "https://example.com", // SAMPLE
    repoUrl: "https://github.com/your-username/lumen-ledger", // SAMPLE
    featured: true,
    placeholder: false,
    screenshots: [
      {
        src: "/projects/lumen-ledger/cover.png",
        alt: "Lumen Ledger dashboard showing total balance, monthly stats, a spending bar chart, and recent transactions.",
        width: 1392,
        height: 752,
      },
    ],
    caseStudy: {
      overview:
        "Lumen Ledger is a personal finance web app for people who want a simple monthly overview. It records income and spending across several accounts, groups them into categories, and shows a single balance with a month-by-month chart. The design favors calm typography and few controls over dashboards full of meters.",
      problem:
        "Personal finance tools often feel either too complex or too cramped. Users must click through many screens to answer one basic question: how much did I spend this month, and where? Imported bank data is also messy, with duplicate entries and unclear categories that make totals hard to trust.",
      objectives: [
        "Show the current balance, monthly income, spending, and savings on one screen.",
        "Let users add and categorize transactions in a few seconds.",
        "Keep account balances correct when entries are edited or removed.",
        "Remain usable on a small screen and with a keyboard.",
      ],
      role: "Solo developer",
      contribution:
        "I planned the data model and API, designed the interface, built every screen, and set up seed data for demos. I also wrote the aggregation queries that build the monthly summary.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
      technicalDecisions: [
        {
          title: "Server components for the dashboard shell",
          body: "The dashboard layout and static labels render on the server. Only the transaction form and chart filter are client components, which keeps the initial bundle small and the page quick to load.",
        },
        {
          title: "Money stored as integer cents",
          body: "All amounts are stored in cents and formatted at the edge of the UI. This avoids floating-point rounding errors that would otherwise drift totals over time.",
        },
        {
          title: "Single aggregation query per view",
          body: "Monthly totals are computed with one SQL query grouped by month and category, then shaped in TypeScript. This replaced several round trips and made the overview page faster and easier to reason about.",
        },
      ],
      process: [
        {
          title: "Paper first",
          body: "I sketched the three core tasks — check balance, add an expense, review a month — and cut every element that did not support one of them.",
        },
        {
          title: "Data model before UI",
          body: "I wrote the schema and a few sample queries before any screens, to confirm the monthly summary was possible without storing derived values.",
        },
        {
          title: "Build, seed, test",
          body: "Each feature shipped with seed data and a manual check for loading, empty, and error states.",
        },
      ],
      features: [
        {
          title: "Monthly overview",
          body: "One card shows balance, income, spending, and savings with a short comparison to last month.",
        },
        {
          title: "Spending chart",
          body: "A simple twelve-month bar chart shows the largest spending month in the accent color for a quick signal.",
        },
        {
          title: "Transaction list",
          body: "Recent entries show name, date, and amount, with edits and deletes available from the same row.",
        },
        {
          title: "Budget notes",
          body: "Each category can carry a short note so budgets are tied to decisions, not just numbers.",
        },
      ],
      challenges: [
        {
          challenge:
            "Editing a transaction changed its month total, but the overview kept showing stale numbers until a full reload.",
          solution:
            "I moved totals into a single server-side loader and revalidated the dashboard path after each mutation, so the summary updates with the list.",
        },
        {
          challenge:
            "Amounts entered like \"12.5\" or \"1,200\" were parsed inconsistently.",
          solution:
            "I added one parse function that normalizes input to integer cents, with tests for rounding and separators, and used it everywhere.",
        },
      ],
      outcomes: [
        "The overview page loads its summary in a single database query.",
        "Manual checks confirmed the monthly total stays correct after adding, editing, and deleting entries.",
      ],
    },
  },
  /* ----------------------------- SAMPLE 2 ----------------------------- */
  {
    slug: "fieldnote",
    name: "Fieldnote",
    category: "Tool",
    summary:
      "A reading companion that keeps notes, highlights, and sources together in one quiet workspace.",
    intro:
      "Fieldnote is a small tool for people who read closely. It pairs a note list with a focused reading column and a source panel, so ideas stay attached to where they came from.",
    role: "Solo developer",
    contribution:
      "Design, data model, editor features, search, and deployment.",
    stack: ["React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
    year: "2025",
    liveUrl: "https://example.com", // SAMPLE
    repoUrl: "https://github.com/your-username/fieldnote", // SAMPLE
    featured: true,
    placeholder: false,
    screenshots: [
      {
        src: "/projects/fieldnote/cover.png",
        alt: "Fieldnote workspace showing a note list, an article with highlighted lines, and a source panel with quotes.",
        width: 1392,
        height: 752,
      },
    ],
    caseStudy: {
      overview:
        "Fieldnote is a lightweight note-taking and reading app. A note holds plain text with inline highlights, tags, and a link to a source. The layout uses three columns on desktop — list, reading pane, source details — and folds into tabs on small screens.",
      problem:
        "Notes taken while reading usually end up in one app and the source in another. When people return later, quotes have lost their page numbers and context. Fieldnote keeps the note and its source in the same view without adding a heavy, feature-packed interface.",
      objectives: [
        "Keep a note, its highlights, and its source on one screen.",
        "Make writing and tagging fast, with keyboard-first controls.",
        "Support search across titles, body text, and tags.",
        "Work offline for reading and sync when a connection returns.",
      ],
      role: "Solo developer",
      contribution:
        "I designed the three-column layout, built the editor and highlight model, wrote the search and sync endpoints, and deployed the app.",
      stack: ["React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
      technicalDecisions: [
        {
          title: "Plain text with range-based highlights",
          body: "Note bodies are stored as plain text, and highlights are stored as start and end offsets. This keeps content portable and makes rendering highlights simple and fast.",
        },
        {
          title: "Local drafts before sync",
          body: "Drafts are saved to browser storage first, then sent to the server. A failed request never loses what the user typed, and retries happen in the background.",
        },
        {
          title: "Postgres full-text search",
          body: "Search uses Postgres full-text search with a weighted title field. It covers notes and tags with one ranked query and no external service.",
        },
      ],
      process: [
        {
          title: "Narrow the scope",
          body: "I cut folders, sharing, and rich text early, and kept the tool focused on notes, highlights, tags, and sources.",
        },
        {
          title: "Design with real text",
          body: "Layouts were tested with real paragraphs at different lengths so the reading column stayed comfortable and line length stayed under control.",
        },
        {
          title: "Keyboard pass",
          body: "Every action got a shortcut and a visible focus state, then I tested the full writing flow without a mouse.",
        },
      ],
      features: [
        {
          title: "Reading column",
          body: "A single-column editor with a comfortable measure and space for highlights in the margin.",
        },
        {
          title: "Highlights with sources",
          body: "Selected text becomes a highlight with a page or location, listed in the source panel.",
        },
        {
          title: "Tags and search",
          body: "Mono tags sit under each note, and one search bar covers titles, text, and tags.",
        },
        {
          title: "Offline drafts",
          body: "Notes save locally first and sync in the background when a connection is available.",
        },
      ],
      challenges: [
        {
          challenge:
            "Highlights shifted when text was edited before them, pointing at the wrong words.",
          solution:
            "I recalculated offsets on save by comparing the old and new text, and dropped highlights whose words were removed instead of leaving broken ranges.",
        },
        {
          challenge: "Search felt slow with many notes and long bodies.",
          solution:
            "I added a stored generated search column with weighted fields and an index, which moved the work to write time and kept queries fast.",
        },
      ],
      outcomes: [
        "Keyboard-only runs of write, highlight, tag, and search work end to end.",
        "Drafts survive a dropped connection and sync after it returns.",
      ],
    },
  },
  /* ----------------------------- SAMPLE 3 ----------------------------- */
  {
    slug: "studio-north",
    name: "Studio North",
    category: "Website",
    summary:
      "An editorial portfolio site for a small architecture studio, built around large type and calm project pages.",
    intro:
      "Studio North needed a site that feels like their work: quiet, precise, and led by images and type. The result is a fast, accessible website with a simple content workflow.",
    role: "Designer and frontend developer",
    contribution:
      "Visual direction, page templates, content model, performance, and accessibility.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2025",
    liveUrl: "https://example.com", // SAMPLE
    repoUrl: "https://github.com/your-username/studio-north", // SAMPLE
    featured: true,
    placeholder: false,
    screenshots: [
      {
        src: "/projects/studio-north/cover.png",
        alt: "Studio North homepage with a large serif headline reading Spaces built around light, above three project tiles.",
        width: 1392,
        height: 752,
      },
    ],
    caseStudy: {
      overview:
        "Studio North is a marketing site for a small architecture studio. It presents selected projects as photo-led case pages, lists services, and gives the studio a simple way to publish new work without touching code.",
      problem:
        "The studio's old site loaded slowly on phones, buried new work three clicks deep, and was hard to update. Visitors often left before seeing images, and the team could not add projects without a developer.",
      objectives: [
        "Load the first project image quickly on mobile connections.",
        "Make the project list visible from the homepage.",
        "Let the studio add projects by editing one data file.",
        "Meet baseline accessibility for keyboard use and color contrast.",
      ],
      role: "Designer and frontend developer",
      contribution:
        "I set the visual direction and type scale, built all templates, shaped the project content model, and handled performance and accessibility.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      technicalDecisions: [
        {
          title: "Static pages from typed data",
          body: "Project pages are generated from a typed data file at build time. The site is fully static, so pages are cheap to serve and hard to break.",
        },
        {
          title: "Image budget per page",
          body: "The homepage shows one cover image per project with explicit sizes and sizes attributes. Remaining photos load on the case page below the fold.",
        },
        {
          title: "One type scale",
          body: "Headlines, body, and mono labels use a small set of tokens. The studio can publish new work without choosing fonts or sizes.",
        },
      ],
      process: [
        {
          title: "Content-first structure",
          body: "I started from the project story the studio tells in meetings, then shaped page sections around those questions.",
        },
        {
          title: "Type and grid tests",
          body: "I tested the layout at small and large widths with the studio's own photos before locking the scale.",
        },
        {
          title: "Measure and trim",
          body: "I measured the built site, cut unused styles and scripts, and checked the main pages on a slow mobile profile.",
        },
      ],
      features: [
        {
          title: "Project tiles",
          body: "Three selected projects appear directly under the headline, each with a large image and short caption.",
        },
        {
          title: "Case pages",
          body: "Each project page pairs photos with short notes on site, light, and materials.",
        },
        {
          title: "Studio page",
          body: "A short introduction to the team and their approach, with contact details.",
        },
        {
          title: "Simple updates",
          body: "New projects are added by editing one typed data file, with no layout work required.",
        },
      ],
      challenges: [
        {
          challenge:
            "Large photos on the first screen pushed text down on small phones.",
          solution:
            "I made images reserve their space with fixed aspect ratios and loaded the first screen at a smaller size, which removed layout shift and kept the headline visible early.",
        },
        {
          challenge:
            "Project captions sat in light grey that failed contrast checks.",
          solution:
            "I darkened the muted text token until it passed on the page background, then rechecked each page.",
        },
      ],
      outcomes: [
        "Every page is statically generated at build time.",
        "A manual keyboard run reached every link and menu control in order.",
      ],
    },
  },
];

/** Published projects that are safe to show as real work. */
export function getPublishedProjects(): Project[] {
  return projects.filter((project) => !project.placeholder);
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return getPublishedProjects().map((project) => project.slug);
}
