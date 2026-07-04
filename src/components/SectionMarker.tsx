type Props = {
  label: string;
  className?: string;
};

export function SectionMarker({ label, className = "" }: Props) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[11px] lg:text-[12px] uppercase tracking-cap text-ink-faint ${className}`}
      aria-hidden
    >
      <span className="text-ink-faint/70">//</span>
      <span>{label}</span>
      <span className="flex-1 h-px bg-line" />
    </div>
  );
}
