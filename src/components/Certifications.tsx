import { ArrowUpRight } from "lucide-react";
import { certifications, education } from "@/content/resume";
import { SectionMarker } from "./SectionMarker";

export function Certifications() {
  return (
    <div className="pt-16 sm:pt-20 lg:pt-28">
      <SectionMarker label="certs" />

      {/* education first — single row */}
      <div className="mt-8 lg:mt-12 mb-8 lg:mb-10">
        <div className="font-mono text-[11px] lg:text-[12px] uppercase tracking-cap text-ink-faint mb-1.5">
          education
        </div>
        {education.map((e) => (
          <div key={e.school} className="font-mono text-[14.5px] lg:text-[15.5px] text-ink">
            <span>{e.degree}</span>
            <span className="text-ink-faint"> @ </span>
            <span>{e.school}</span>
            <span className="text-ink-faint">
              {" "}
              — {e.period.from} → {e.period.to}
            </span>
          </div>
        ))}
      </div>

      <div className="font-mono text-[11px] lg:text-[12px] uppercase tracking-cap text-ink-faint mb-3">
        certifications
      </div>

      <ul className="space-y-px">
        {certifications.map((c) => (
          <li key={c.url} className="border-t border-line last:border-b">
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-3 lg:py-4 font-mono text-[13.5px] sm:text-sm lg:text-[15px] text-ink hover:text-ink-muted transition-colors"
            >
              <span className="flex items-baseline gap-3 min-w-0">
                <span>{c.name}</span>
                <span className="text-ink-faint truncate">/ {c.issuer}</span>
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-faint shrink-0 group-hover:text-ink transition-colors"
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
