interface TechPillProps {
  readonly label: string;
}

export function TechPill({ label }: TechPillProps) {
  return (
    <span
      data-pill-item
      className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[rgba(248,241,232,0.55)] px-3 py-0.5 font-[family-name:var(--font-sans)] text-[length:var(--text-pill)] tracking-[0.01em] text-charcoal/85"
    >
      {label}
    </span>
  );
}
