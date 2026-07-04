import Link from "next/link";
import { person, site } from "@/content/resume";

export function Footer() {
  return (
    <footer className="mt-24 sm:mt-28 lg:mt-36 pb-16 lg:pb-20 pt-10 lg:pt-12 border-t border-line">
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11.5px] lg:text-[13px] text-ink-faint">
        <div className="flex items-center gap-3">
          <span>updated {site.updatedAt.toLowerCase()}</span>
          <span aria-hidden>·</span>
          <Link
            href="/notes"
            className="text-ink-muted hover:text-ink transition-colors"
          >
            notes
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <span>{person.fullName.toLowerCase()}</span>
          <span aria-hidden>·</span>
          <span>{site.domain}</span>
        </div>
      </div>
    </footer>
  );
}
