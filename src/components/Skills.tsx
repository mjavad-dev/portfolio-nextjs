import { skills } from "@/content/resume";
import { SectionMarker } from "./SectionMarker";

export function Skills() {
  return (
    <div className="pt-16 sm:pt-20 lg:pt-28">
      <SectionMarker label="stack" />

      <dl className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-5 font-mono text-[14px] sm:text-[14.5px] lg:text-[15.5px] leading-[1.9]">
        {skills.map((group) => (
          <div
            key={group.label}
            className="grid grid-cols-[88px_1fr] sm:grid-cols-[100px_1fr] lg:grid-cols-[110px_1fr] gap-x-4 gap-y-1"
          >
            <dt className="text-ink-faint lowercase pt-[1px]">{group.label}</dt>
            <dd className="text-ink">
              {group.items.map((item, i) => (
                <span key={item}>
                  <span>{item}</span>
                  {i < group.items.length - 1 && (
                    <span className="text-ink-faint" aria-hidden>
                      ,{" "}
                    </span>
                  )}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
