import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="font-display text-3xl sm:text-4xl text-ink mt-12 mb-6 leading-tight tracking-tight">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-mono text-xs uppercase tracking-cap text-ink-faint mt-12 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-mono text-base text-ink mt-8 mb-3 font-medium">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="font-mono text-[15px] leading-[1.85] text-ink mb-5">
        {children}
      </p>
    ),
    a: ({ href = "#", children }) => (
      <Link
        href={href}
        className="text-ink underline underline-offset-4 decoration-ink-faint hover:decoration-ink transition-colors"
      >
        {children}
      </Link>
    ),
    em: ({ children }) => (
      <em className="italic text-ink">{children}</em>
    ),
    strong: ({ children }) => (
      <strong className="text-ink font-semibold">{children}</strong>
    ),
    code: ({ children }) => (
      <code className="font-mono text-[13px] bg-paper-3 px-1.5 py-0.5 rounded border border-line">
        {children}
      </code>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-ink pl-4 my-6 italic text-ink-muted">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="border-line my-10" />,
    ul: ({ children }) => (
      <ul className="font-mono text-[15px] leading-[1.85] text-ink mb-5 space-y-1.5 list-disc pl-5 marker:text-ink-faint">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="font-mono text-[15px] leading-[1.85] text-ink mb-5 space-y-1.5 list-decimal pl-5 marker:text-ink-faint">
        {children}
      </ol>
    ),
    ...components,
  };
}
