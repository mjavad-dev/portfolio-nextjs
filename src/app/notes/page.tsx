import Link from "next/link";
import type { Metadata } from "next";
import { getAllNotes } from "@/lib/notes";
import { SectionMarker } from "@/components/SectionMarker";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short essays and notes on web, product, and security.",
};

export default async function NotesIndexPage() {
  const notes = await getAllNotes();

  return (
    <main className="mx-auto w-full px-5 sm:px-8 lg:px-12 max-w-[680px] lg:max-w-[820px] xl:max-w-[920px] pt-16 pb-24">
      <Link
        href="/"
        className="font-mono text-[12px] text-ink-faint hover:text-ink transition-colors"
      >
        ← back
      </Link>

      <h1 className="mt-6 font-display text-[40px] sm:text-[48px] leading-[1.05] tracking-tight text-ink">
        Notes <span className="italic">&amp; thoughts</span>
      </h1>
      <p className="mt-4 font-mono text-[14px] text-ink-muted leading-[1.85] max-w-[55ch]">
        Short essays on web craft, product, and the occasional security
        finding. Drop new posts as <code className="text-ink font-medium">.mdx</code>{" "}
        files into <code className="text-ink font-medium">/content/notes</code>.
      </p>

      <div className="mt-12">
        <SectionMarker label="all" />

        {notes.length === 0 ? (
          <div className="mt-10 font-mono text-[14px] text-ink-muted">
            <p>No notes published yet.</p>
            <p className="mt-2 text-ink-faint">
              Add an <code>.mdx</code> file under{" "}
              <code>/content/notes/</code> with frontmatter for{" "}
              <code>title</code>, <code>date</code>, and{" "}
              <code>summary</code>.
            </p>
          </div>
        ) : (
          <ul className="mt-6 divide-y divide-line">
            {notes.map((n) => (
              <li key={n.slug}>
                <Link
                  href={`/notes/${n.slug}`}
                  className="group flex flex-col gap-1 py-5 sm:py-6"
                >
                  <div className="flex items-baseline justify-between gap-4 font-mono">
                    <span className="text-[14.5px] text-ink group-hover:text-ink-muted transition-colors">
                      {n.title}
                    </span>
                    <time
                      dateTime={n.date}
                      className="text-[11.5px] text-ink-faint shrink-0 tabular-nums"
                    >
                      {new Date(n.date).toLocaleDateString("en-GB", {
                        year: "numeric",
                        month: "short",
                        day: "2-digit",
                      })}
                    </time>
                  </div>
                  {n.summary && (
                    <p className="font-mono text-[13px] text-ink-muted leading-[1.7]">
                      {n.summary}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
