import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";

export type NoteMeta = {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  tags?: string[];
};

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

async function ensureDir() {
  try {
    await fs.access(NOTES_DIR);
  } catch {
    /* directory doesn't exist - that's fine, just means no notes */
  }
}

export async function getAllNotes(): Promise<NoteMeta[]> {
  await ensureDir();
  let files: string[] = [];
  try {
    files = await fs.readdir(NOTES_DIR);
  } catch {
    return [];
  }

  const notes = await Promise.all(
    files
      .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(NOTES_DIR, file), "utf8");
        const { data } = matter(raw);
        const slug = file.replace(/\.mdx?$/, "");
        return {
          slug,
          title: (data.title as string) ?? slug,
          date: (data.date as string) ?? new Date().toISOString(),
          summary: data.summary as string | undefined,
          tags: data.tags as string[] | undefined,
        } satisfies NoteMeta;
      })
  );

  return notes.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getNote(slug: string): Promise<{
  meta: NoteMeta;
  source: string;
} | null> {
  await ensureDir();
  const candidates = [`${slug}.mdx`, `${slug}.md`];
  for (const file of candidates) {
    try {
      const raw = await fs.readFile(path.join(NOTES_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        meta: {
          slug,
          title: (data.title as string) ?? slug,
          date: (data.date as string) ?? new Date().toISOString(),
          summary: data.summary as string | undefined,
          tags: data.tags as string[] | undefined,
        },
        source: content,
      };
    } catch {
      /* try next */
    }
  }
  return null;
}
