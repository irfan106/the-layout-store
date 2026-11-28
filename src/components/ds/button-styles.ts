export type ButtonTone = "primary" | "secondary" | "quiet";
export type ButtonSize = "md" | "lg" | "icon";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-medium transition-[color,background-color,border-color,box-shadow,translate] duration-200 ease-paper active:translate-0 active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 disabled:translate-0 disabled:shadow-none [&_svg]:shrink-0";

const tones: Record<ButtonTone, string> = {
  primary: "bg-berry text-sheet hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-berry-deep hover:shadow-riso",
  secondary: "border border-ink/25 bg-sheet text-ink hover:border-ink aria-pressed:border-berry aria-pressed:bg-berry aria-pressed:text-sheet",
  quiet: "text-berry underline decoration-pink decoration-2 underline-offset-4 hover:decoration-berry [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-control px-5 text-sm",
  lg: "min-h-control px-7 text-base",
  /** 32px visual, 44px hit area via the pseudo-element. Needs an aria-label. */
  icon: "relative h-8 w-8 text-xs before:absolute before:-inset-1.5 before:content-['']",
};

/** Shared by Button and ButtonLink so links and buttons look identical. */
export function buttonClass(tone: ButtonTone, size: ButtonSize, className?: string): string {
  const sizing = tone === "quiet" ? "min-h-control px-1 text-sm" : sizes[size];
  return [base, tones[tone], sizing, className].filter(Boolean).join(" ");
}
