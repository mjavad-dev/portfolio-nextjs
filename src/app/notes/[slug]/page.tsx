import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { useMDXComponents } from "../../../../mdx-components";
import { getAllNotes, getNote } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const notes = await getAllNotes();
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) return {};
  return {
    title: note.meta.title,
    description: note.meta.summary,
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();

  const { content } = await compileMDX({
    source: note.source,
    components: useMDXComponents({}),
    options: { parseFrontmatter: false },
  });

  return (
    <main className="mx-auto w-full px-5 sm:px-8 lg:px-12 max-w-[680px] lg:max-w-[760px] pt-16 pb-24">
      <Link
        href="/notes"
        className="font-mono text-[12px] text-ink-faint hover:text-ink transition-colors"
      >
        ← all notes
      </Link>

      <article className="mt-8">
        <header>
          <time
            dateTime={note.meta.date}
            className="font-mono text-[11.5px] uppercase tracking-cap text-ink-faint"
          >
            {new Date(note.meta.date).toLocaleDateString("en-GB", {
              year: "numeric",
              month: "long",
              day: "2-digit",
            })}
          </time>
          <h1 className="mt-3 font-display text-[36px] sm:text-[44px] leading-[1.1] tracking-tight text-ink">
            {note.meta.title}
          </h1>
          {note.meta.summary && (
            <p className="mt-4 font-mono text-[14.5px] text-ink-muted leading-[1.8]">
              {note.meta.summary}
            </p>
          )}
        </header>

        <hr className="my-10 border-line" />

        <div className="prose-content">{content}</div>
      </article>
    </main>
  );
}
