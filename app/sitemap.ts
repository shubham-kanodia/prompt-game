import type { MetadataRoute } from "next";
import { authoredSlugs } from "@/content/cases";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cracked.breaktheprompt.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["", "/precinct", "/leaderboard", "/terms"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const casePages = authoredSlugs().map((slug) => ({
    url: `${BASE}/case/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticPages, ...casePages];
}
