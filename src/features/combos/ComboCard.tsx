import Link from "next/link";
import type { ComboView, MagazineTemplate } from "@/types/catalog";
import { ButtonLink, Price } from "@/components/ds";
import { ProductArt } from "@/components/art";
import { AddComboButton } from "./AddComboButton";
import { TemplateIcon } from "@/components/ds/icons";

export type ComboTint = "thistle" | "sky" | "petal" | "blush";

/** Surface colours a list of combo cards cycles through. */
export const comboTints: ComboTint[] = ["thistle", "sky", "petal"];

const tintClass: Record<ComboTint, string> = {
  thistle: "bg-thistle",
  sky: "bg-sky",
  petal: "bg-petal",
  blush: "bg-blush",
};

/** Combo summary. Combos with a magazine send people to pick templates first. */
export interface ComboCardProps {
  combo: ComboView;
  /** Cover drawn for the combo's magazine, if it has one. */
  cover?: MagazineTemplate;
  /** Surface behind the product drawings. */
  tint?: ComboTint;
}

export function ComboCard({ combo, cover, tint = "blush" }: ComboCardProps) {
  const saving = combo.listPrice - combo.price;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-line bg-sheet transition-colors duration-300 hover:border-ink/40">
      <div className={`grain relative flex h-36 items-end justify-center gap-1 overflow-hidden px-6 pt-6 ${tintClass[tint]}`}>
        {combo.lines.slice(0, 3).map((l, i) => (
          <ProductArt
            key={`${l.productId}-${i}`}
            kind={l.kind}
            selection={l.selection}
            template={cover}
            seed={`combo-${combo.id}-${i}`}
            className="w-24 shrink-0 translate-y-4 transition-transform duration-500 ease-paper group-hover:translate-y-1"
          />
        ))}
        {saving > 0 && (
          <span className="absolute right-4 top-4 rotate-6 rounded-control bg-berry px-3 py-1 text-xs font-medium text-sheet">
            Save {Math.round((saving / combo.listPrice) * 100)}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-ink-soft">{combo.occasion}</p>
        <h3 className="mt-1 font-display text-xl">
          <Link href={`/combos/${combo.slug}`} className="after:absolute after:inset-0 hover:text-berry">
            {combo.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-ink-soft">{combo.blurb}</p>
        <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-4 text-sm">
          {combo.lines.map((l, i) => (
            <li key={`${l.productId}-${i}`} className="flex justify-between gap-4">
              <span>{l.name}</span>
              <span className="text-right text-ink-soft">{l.summary}</span>
            </li>
          ))}
        </ul>
        {/* Price on its own line, then a full-width button, so every card ends the same way. */}
        <div className="relative z-10 mt-6 flex flex-col gap-4">
          <Price amount={combo.price} compareAt={combo.listPrice} size="lg" />
          {combo.needsTemplates ? (
            <ButtonLink href={`/combos/${combo.slug}`} className="w-full">
              <TemplateIcon />
              Choose templates
            </ButtonLink>
          ) : (
            <AddComboButton combo={combo} className="w-full" />
          )}
        </div>
      </div>
    </article>
  );
}
