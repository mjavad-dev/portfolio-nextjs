import type { MetadataRoute } from "next";
import { getAllNotes } from "@/lib/notes";
import { site } from "@/content/resume";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = `https://${site.domain}`;
  const notes = await getAllNotes();

  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/notes`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    ...notes.map((n) => ({
      url: `${base}/notes/${n.slug}`,
      lastModified: new Date(n.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
