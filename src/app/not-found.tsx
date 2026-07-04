import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[680px] lg:max-w-[820px] flex-col items-start justify-center px-5 sm:px-8 lg:px-12 font-mono">
      <div className="text-[11px] uppercase tracking-cap text-ink-faint mb-3">
        // 404
      </div>
      <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.05] tracking-tight text-ink">
        Page <span className="italic">not found</span>
      </h1>
      <p className="mt-6 text-[14.5px] leading-[1.85] text-ink-muted">
        The page you're looking for has either moved or never existed in the
        first place.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-ink hover:bg-ink hover:text-paper hover:border-ink transition-colors"
      >
        ← back home
      </Link>
    </main>
  );
}
