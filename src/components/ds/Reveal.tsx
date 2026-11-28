"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  /** Stagger in ms when several reveal together. */
  delay?: number;
  as?: ElementType;
  className?: string;
}

/**
 * Fades and lifts its content in the first time it scrolls into view. Content
 * is visible without JavaScript; only things below the fold are hidden, after
 * mount, so nothing flashes.
 */
export function Reveal({ children, delay = 0, as: Tag = "div", className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.dataset.reveal = "out";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-reveal="in" style={{ "--reveal-delay": `${delay}ms` } as CSSProperties} className={className}>
      {children}
    </Tag>
  );
}
