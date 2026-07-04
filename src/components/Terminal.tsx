"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { links, person } from "@/content/resume";
import { Typewriter, type Line } from "./Typewriter";

const HANDLE = "mjrezaei";
const COMMAND = `npx ${HANDLE}`;

export function Terminal() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard not available */
    }
  };

  // build the terminal script from real resume data
  const lines: Line[] = [
    { kind: "prompt", content: COMMAND },
    { kind: "ok", content: "resolved registry · 3 packs · 240kb" },
    { kind: "blank" },
    { kind: "text", content: "Hey — thanks for stopping by." },
    { kind: "text", content: `I'm ${person.fullName}.` },
    { kind: "text", content: "Here's where to find me online:" },
    { kind: "blank" },
    ...links.map<Line>((l) => ({
      kind: "link",
      label: l.label,
      href: l.href,
      display: l.display,
    })),
    {
      kind: "kv",
      key: "location",
      value: person.currentLocation,
    },
    { kind: "blank" },
    {
      kind: "text",
      content: "Feel free to reach out — happy to chat.",
      className: "text-ink-muted",
    },
  ];

  return (
    <div className="mt-10 lg:mt-14 rounded-md border border-line bg-paper-3 overflow-hidden">
      {/* title bar — GitHub-style minimal */}
      <div className="flex items-center justify-between px-4 lg:px-5 py-2.5 lg:py-3 border-b border-line bg-paper-2">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-paper" />
          <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-paper" />
          <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-paper" />
        </div>
        <span className="font-mono text-[11px] sm:text-xs lg:text-[13px] text-ink-muted">
          ~/{HANDLE} — zsh
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "copied" : "copy command"}
          className="flex items-center gap-1 font-mono text-[11px] sm:text-xs lg:text-[13px] text-ink-muted hover:text-ink transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 lg:h-3.5 lg:w-3.5" /> copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3 lg:h-3.5 lg:w-3.5" /> copy
            </>
          )}
        </button>
      </div>

      {/* body — typewriter does the work */}
      <div className="px-4 py-5 sm:px-5 sm:py-6 lg:px-7 lg:py-8">
        <Typewriter lines={lines} speed={16} linePause={70} />
      </div>
    </div>
  );
}
