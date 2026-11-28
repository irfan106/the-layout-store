import type { ReactNode } from "react";

export interface SectionProps {
  id?: string;
  title: string;
  intro?: string;
  /** Right-aligned link or button next to the heading. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Page section with a heading block. Keeps section spacing consistent. */
export function Section({ id, title, intro, action, children, className }: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-14 sm:py-20 ${className ?? ""}`}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 id={headingId} className="font-display text-2xl sm:text-3xl">
            {title}
          </h2>
          {intro && <p className="mt-3 text-ink-soft">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
