"use client";

import { useEffect, useRef, useState } from "react";

export type Line =
  | { kind: "text"; content: string; className?: string }
  | { kind: "prompt"; content: string }            // $ prefixed line
  | { kind: "ok"; content: string }                // ✓ success line
  | { kind: "blank" }                              // spacer
  | { kind: "link"; label: string; href: string; display: string }
  | { kind: "kv"; key: string; value: string };    // "location: Tehran, Iran"

type Props = {
  lines: Line[];
  /** ms per character */
  speed?: number;
  /** ms pause between lines */
  linePause?: number;
  /** start typing only when in viewport */
  triggerOnView?: boolean;
  /** called when typing completes */
  onDone?: () => void;
};

/**
 * Types lines sequentially. Skips the typing animation if the user
 * has prefers-reduced-motion enabled.
 */
export function Typewriter({
  lines,
  speed = 18,
  linePause = 90,
  triggerOnView = true,
  onDone,
}: Props) {
  const [revealed, setRevealed] = useState<number>(0); // index of last fully-revealed line
  const [partial, setPartial] = useState<string>("");
  const [done, setDone] = useState(false);
  const [armed, setArmed] = useState(!triggerOnView);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // arm on viewport intersection
  useEffect(() => {
    if (!triggerOnView || armed) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setArmed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [triggerOnView, armed]);

  // honor reduced motion — render everything immediately
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setRevealed(lines.length);
      setDone(true);
      onDone?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines.length]);

  // typing engine
  useEffect(() => {
    if (!armed || done) return;
    if (revealed >= lines.length) {
      setDone(true);
      onDone?.();
      return;
    }
    const line = lines[revealed];

    // non-text lines reveal instantly
    if (line.kind === "blank" || line.kind === "link" || line.kind === "kv") {
      const t = setTimeout(() => {
        setRevealed((r) => r + 1);
        setPartial("");
      }, linePause);
      return () => clearTimeout(t);
    }

    const full = line.content;
    if (partial.length >= full.length) {
      const t = setTimeout(() => {
        setRevealed((r) => r + 1);
        setPartial("");
      }, linePause);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setPartial(full.slice(0, partial.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [armed, done, revealed, partial, lines, speed, linePause, onDone]);

  return (
    <div ref={containerRef} className="font-mono text-[12.5px] sm:text-[13px] lg:text-[14.5px] leading-[1.95]">
      {lines.map((line, i) => {
        const isRevealed = i < revealed;
        const isCurrent = i === revealed;
        if (!isRevealed && !isCurrent && !done) return null;

        switch (line.kind) {
          case "blank":
            return <div key={i} className="h-3" aria-hidden />;

          case "prompt": {
            const text = isRevealed ? line.content : partial;
            return (
              <div key={i} className="text-ink">
                <span className="text-ink-faint select-none">$ </span>
                <span>{text}</span>
                {isCurrent && !done && <span className="cursor-blink" aria-hidden />}
              </div>
            );
          }

          case "ok": {
            const text = isRevealed ? line.content : partial;
            return (
              <div key={i} className="text-ink-muted">
                <span className="text-ink select-none">✓ </span>
                <span>{text}</span>
                {isCurrent && !done && <span className="cursor-blink" aria-hidden />}
              </div>
            );
          }

          case "text": {
            const text = isRevealed ? line.content : partial;
            return (
              <div key={i} className={`text-ink ${line.className ?? ""}`}>
                <span>{text}</span>
                {isCurrent && !done && <span className="cursor-blink" aria-hidden />}
              </div>
            );
          }

          case "link":
            return (
              <div key={i} className="text-ink-muted">
                <span className="inline-block w-[88px] sm:w-[96px] lg:w-[112px]">
                  {line.label}:
                </span>
                <a
                  href={line.href}
                  target={line.href.startsWith("http") ? "_blank" : undefined}
                  rel={line.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-ink underline underline-offset-4 decoration-ink-faint hover:decoration-ink transition-colors"
                >
                  {line.display}
                </a>
              </div>
            );

          case "kv":
            return (
              <div key={i} className="text-ink-muted">
                <span className="inline-block w-[88px] sm:w-[96px] lg:w-[112px]">
                  {line.key}:
                </span>
                <span className="text-ink">{line.value}</span>
              </div>
            );
        }
      })}

      {/* trailing cursor when everything's done */}
      {done && (
        <div className="text-ink mt-1">
          <span className="text-ink-faint select-none">$ </span>
          <span className="cursor-blink" aria-hidden />
        </div>
      )}
    </div>
  );
}
