import type { ReactNode } from "react";

export interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  /** Accessible name; the moving copy is hidden from screen readers. */
  label: string;
  className?: string;
}

/**
 * Endless horizontal scroll of its children. Pauses on hover and stops for
 * people who prefer reduced motion.
 */
export function Marquee({ children, reverse, label, className }: MarqueeProps) {
  return (
    <div
      role="region"
      aria-label={label}
      className={`group/marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)] ${className ?? ""}`}
    >
      <div
        className={`flex w-max will-change-transform group-hover/marquee:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        <div className="flex shrink-0">{children}</div>
        <div aria-hidden className="flex shrink-0">
          {children}
        </div>
      </div>
    </div>
  );
}
