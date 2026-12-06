import type { ReactNode } from "react";

interface SectionContainerProps {
  readonly id?: string;
  readonly children: ReactNode;
  readonly className?: string;
}

export function SectionContainer({
  id,
  children,
  className = "",
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-[var(--container-max)] px-[var(--gutter-x)] ${className}`}
    >
      {children}
    </section>
  );
}
