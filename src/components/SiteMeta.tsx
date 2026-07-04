import { site } from "@/content/resume";

export function SiteMeta() {
  return (
    <div className="flex items-center justify-between text-[11px] sm:text-xs lg:text-[13px] font-mono text-ink-muted pt-10 sm:pt-14 lg:pt-20 pb-2">
      <span>{site.domain}</span>
      <span className="text-ink-faint">
        {site.version} · build {site.build}
      </span>
    </div>
  );
}
