import { site } from "@/data/site";

/**
 * Base URL for canonical links, sitemap, and robots.
 * Set `site.url` in src/data/site.ts or NEXT_PUBLIC_SITE_URL in the environment.
 */
export function getSiteUrl(): string {
  const raw = site.url ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export const defaultDescription =
  "Portfolio of Dexter Miranda, a software developer who builds thoughtful, useful digital products with code and design.";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const base = getSiteUrl();
  const url = `${base}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      siteName: site.name,
      title,
      description,
      url,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
    },
  };
}
