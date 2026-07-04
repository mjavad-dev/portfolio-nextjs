"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const tabs = [
  { num: "01", label: "about", href: "#about" },
  { num: "02", label: "experience", href: "#experience" },
  { num: "03", label: "skills", href: "#skills" },
  { num: "04", label: "certs", href: "#certs" },
] as const;

export function Tabs() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const ids = tabs.map((t) => t.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the entry closest to the top that's intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="page sections"
      className="mt-10 sm:mt-12 lg:mt-16 mb-1 flex flex-wrap items-center gap-x-6 lg:gap-x-8 gap-y-3 font-mono text-[13px] sm:text-sm lg:text-[15px]"
    >
      {tabs.map(({ num, label, href }) => {
        const id = href.slice(1);
        const isActive = active === id;
        return (
          <Link
            key={num}
            href={href}
            scroll
            aria-current={isActive ? "true" : undefined}
            className={`group flex items-baseline gap-2 transition-colors ${
              isActive ? "text-ink" : "text-ink-faint hover:text-ink-muted"
            }`}
          >
            <span
              className={`tabular-nums ${
                isActive ? "text-ink" : "text-ink-faint"
              }`}
            >
              {num}
            </span>
            <span
              className={`${
                isActive
                  ? "text-ink font-medium underline underline-offset-[6px] decoration-ink decoration-1"
                  : ""
              }`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
