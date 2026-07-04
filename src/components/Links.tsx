import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { links, person } from "@/content/resume";

const ICONS: Record<string, LucideIcon> = {
  email: Mail,
  phone: Phone,
  quera: ArrowUpRight,
  location: MapPin,
};

export function Links() {
  return (
    <div className="mt-6 lg:mt-8 flex flex-wrap items-center gap-2 lg:gap-2.5">
      {links.map((l) => {
        const Icon = ICONS[l.label] ?? ArrowUpRight;
        const isExternal = l.href.startsWith("http");
        return (
          <a
            key={l.label}
            href={l.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 lg:px-4 py-1.5 lg:py-2 font-mono text-[12.5px] lg:text-[13.5px] text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors"
          >
            <Icon
              className="h-3.5 w-3.5 text-ink-faint group-hover:text-paper transition-colors"
              aria-hidden
            />
            <span className="lowercase">{l.label}</span>
            {isExternal && (
              <ArrowUpRight
                className="h-3 w-3 text-ink-faint group-hover:text-paper transition-colors"
                aria-hidden
              />
            )}
          </a>
        );
      })}
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 lg:px-4 py-1.5 lg:py-2 font-mono text-[12.5px] lg:text-[13.5px] text-ink-muted">
        <MapPin className="h-3.5 w-3.5 text-ink-faint" aria-hidden />
        <span className="lowercase">{person.currentLocation}</span>
      </span>
    </div>
  );
}
