interface EditorialEyebrowProps {
  readonly text: string;
  readonly variant?: "left" | "centered";
  readonly className?: string;
}

export function EditorialEyebrow({
  text,
  variant = "left",
  className = "",
}: EditorialEyebrowProps) {
  if (variant === "centered") {
    return (
      <div
        aria-hidden="true"
        className={`inline-flex items-center gap-3 font-[family-name:var(--font-jp)] text-[length:var(--text-eyebrow-jp)] tracking-[var(--tracking-eyebrow)] text-parchment/80 ${className}`}
      >
        <span className="sakura-rule" />
        <span>{text}</span>
        <span className="sakura-rule" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center gap-3 font-[family-name:var(--font-jp)] text-[length:var(--text-eyebrow-jp)] tracking-[var(--tracking-eyebrow)] text-muted-grey ${className}`}
    >
      <span>{text}</span>
      <span className="sakura-rule" />
    </div>
  );
}
