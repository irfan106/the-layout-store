import { inr } from "@/lib/format";

export type PriceTone = "plain" | "ribbon";

export interface PriceProps {
  amount: number;
  /** Original price, shown struck through when higher than amount. */
  compareAt?: number;
  size?: "md" | "lg";
  prefix?: string;
  /** "ribbon" is light text for the gift ribbon across a ProductTile's corner; the ribbon supplies the colour. */
  tone?: PriceTone;
}

export function Price({ amount, compareAt, size = "md", prefix, tone = "plain" }: PriceProps) {
  const showCompare = compareAt !== undefined && compareAt > amount;

  if (tone === "ribbon") {
    return (
      <span className="inline-flex items-baseline gap-1 text-sheet">
        {prefix && <span className="text-2xs text-blush">{prefix}</span>}
        <span className="font-display text-base leading-none">{inr(amount)}</span>
        {showCompare && (
          <s className="text-2xs text-blush">
            <span className="sr-only">was </span>
            {inr(compareAt)}
          </s>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-baseline gap-2">
      <span className={size === "lg" ? "font-display text-2xl" : "font-medium"}>
        {prefix && <span className="font-sans text-sm text-ink-soft">{prefix} </span>}
        {inr(amount)}
      </span>
      {showCompare && (
        <s className="text-sm text-ink-soft">
          <span className="sr-only">was </span>
          {inr(compareAt)}
        </s>
      )}
    </span>
  );
}
