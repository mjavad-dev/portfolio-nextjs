"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { formatCityTime, person, site } from "@/content/resume";

export function StatusBar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [time, setTime] = useState<string>("--:--:--");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(formatCityTime());
    const id = setInterval(() => setTime(formatCityTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div
      role="status"
      aria-label="site status bar"
      className="flex items-center justify-between gap-4 pt-6 lg:pt-8 pb-3 text-[11px] sm:text-xs lg:text-[13px] text-ink-muted font-mono"
    >
      {/* availability — pulsing pure-black dot */}
      <div className="flex items-center gap-2">
        <span aria-hidden className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-ink opacity-70 animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
        </span>
        <span className="lowercase">{person.availability}</span>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <time
          suppressHydrationWarning
          dateTime={mounted ? new Date().toISOString() : undefined}
          className="tabular-nums"
        >
          {time}
        </time>
        <span aria-hidden className="text-ink-faint">·</span>
        <span className="lowercase">{site.city}</span>
        <button
          type="button"
          aria-label={isDark ? "switch to light mode" : "switch to dark mode"}
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="ml-1 rounded p-0.5 text-ink-muted hover:text-ink transition-colors"
        >
          {mounted && isDark ? (
            <Sun className="h-3.5 w-3.5" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
