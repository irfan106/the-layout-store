import type { ReactNode } from "react";

export interface PaperSize {
  id: string;
  label: string;
  detail?: string;
  /** Width relative to the largest size, 0 to 1. */
  scale: number;
}

export interface SizeStackProps {
  sizes: PaperSize[];
  active: string;
  /** The object drawn at the active size, usually a MagazineCover. */
  children: ReactNode;
}

/**
 * Shows the active size at true relative scale, with outlines of the other
 * sizes behind it, all aligned bottom-left like sheets on a table.
 */
export function SizeStack({ sizes, active, children }: SizeStackProps) {
  const current = sizes.find((s) => s.id === active) ?? sizes[0];
  return (
    <div className="relative aspect-[210/297] w-full">
      {sizes.map((s) => (
        <div
          key={s.id}
          aria-hidden
          style={{ width: `${s.scale * 100}%` }}
          className={`absolute bottom-0 left-0 aspect-[210/297] rounded-print border transition-colors duration-500 ${
            s.id === current.id ? "border-transparent" : "border-ink/25 bg-sheet/35"
          }`}
        >
          {s.id !== current.id && (
            <span className="absolute right-2 top-1.5 text-2xs font-medium text-ink-soft">{s.label}</span>
          )}
        </div>
      ))}
      <div
        style={{ width: `${current.scale * 100}%` }}
        className="absolute bottom-0 left-0 transition-[width] duration-500 ease-paper"
      >
        {children}
      </div>
    </div>
  );
}
