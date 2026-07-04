import { experience } from "@/content/resume";
import { SectionMarker } from "./SectionMarker";

export function Experience() {
  return (
    <div className="pt-16 sm:pt-20 lg:pt-28">
      <SectionMarker label="now" />

      <div className="mt-8 lg:mt-12 space-y-10 lg:space-y-14">
        {experience.map((role, i) => {
          const isCurrent = role.period.to === "ongoing";
          return (
            <article key={`${role.org}-${i}`} className="group">
              {/* role headline - matching the screenshot:
                  "working
                   Software Engineer @ Core Marketing Partners— since ..."   */}
              <div className="font-mono text-[11px] uppercase tracking-cap text-ink-faint mb-1.5">
                {isCurrent ? "working" : "previously"}
              </div>

              <h3 className="font-mono text-[14.5px] sm:text-[15px] lg:text-[16px] text-ink leading-snug">
                <span>{role.title}</span>
                <span className="text-ink-faint"> @ </span>
                {role.url ? (
                  <a
                    href={role.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-ink-muted underline underline-offset-4 decoration-ink-faint hover:decoration-ink transition-colors"
                  >
                    {role.org}
                  </a>
                ) : (
                  <span className="text-ink">{role.org}</span>
                )}
                <span className="text-ink-faint">
                  {" — "}
                  {isCurrent
                    ? `since ${role.period.from}`
                    : `${role.period.from} → ${role.period.to}`}
                </span>
              </h3>

              {/* tech stack */}
              {role.stack.length > 0 && (
                <div className="mt-2 font-mono text-[12.5px] lg:text-[13.5px] text-ink-muted">
                  {role.stack.map((s, idx) => (
                    <span key={s}>
                      <span>{s}</span>
                      {idx < role.stack.length - 1 && (
                        <span className="text-ink-faint mx-2" aria-hidden>
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              )}

              {/* highlights */}
              {role.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5 font-mono text-[13px] sm:text-[13.5px] lg:text-[14.5px] leading-[1.85] text-ink-muted max-w-[64ch]">
                  {role.highlights.map((h, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-ink-faint shrink-0" aria-hidden>
                        ―
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
