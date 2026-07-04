import { Fragment } from "react";
import { person } from "@/content/resume";
import { SectionMarker } from "./SectionMarker";

/**
 * Render a string with light markdown-lite emphasis:
 *   **bold**  -> bold ink (semantic emphasis)
 *   *italic*  -> italic muted ink
 * Intentionally lightweight - no full markdown parser needed for prose paragraphs.
 */
function renderInline(text: string): React.ReactNode {
  // Combined regex: `**bold**` OR `*italic*`
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**")) {
      return (
        <strong
          key={i}
          className="text-ink font-semibold not-italic"
        >
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("*") && tok.endsWith("*")) {
      return (
        <em key={i} className="italic text-ink">
          {tok.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={i}>{tok}</Fragment>;
  });
}

export function Bio() {
  return (
    <div className="pt-12 sm:pt-14 lg:pt-20">
      <SectionMarker label="bio" />
      <div className="mt-7 lg:mt-9 space-y-5 lg:space-y-6 font-mono text-[14.5px] sm:text-[15px] lg:text-[16px] leading-[1.9] text-ink max-w-[68ch]">
        {person.bio.map((para, i) => (
          <p key={i}>{renderInline(para.text)}</p>
        ))}
      </div>
    </div>
  );
}
