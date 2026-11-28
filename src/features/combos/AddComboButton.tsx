"use client";

import type { ComboView, MagazineTemplate } from "@/types/catalog";
import { Button } from "@/components/ds";
import { useAddToCart } from "@/features/cart/use-add-to-cart";
import { BagIcon } from "@/components/ds/icons";

export interface AddComboButtonProps {
  combo: ComboView;
  /** Chosen templates for the combo's magazine items, in order. */
  templates?: MagazineTemplate[];
  disabled?: boolean;
  size?: "md" | "lg";
  className?: string;
}

export function AddComboButton({ combo, templates = [], disabled, size = "md", className }: AddComboButtonProps) {
  const addToCart = useAddToCart();
  const magazine = combo.lines.find((l) => l.kind === "magazine");

  return (
    <Button
      type="button"
      size={size}
      disabled={disabled}
      className={className}
      onClick={() =>
        addToCart({
          type: "combo",
          refId: combo.id,
          name: combo.name,
          summary: combo.lines.map((l) => `${l.name} (${l.summary})`).join(", "),
          kind: magazine ? "magazine" : (combo.lines[0]?.kind ?? "magazine"),
          selection: magazine?.selection,
          templateIds: templates.map((t) => t.id),
          templateNames: templates.map((t) => t.name),
          unitPrice: combo.price,
          qty: 1,
          photos: combo.photos,
          minPhotoPx: combo.minPhotoPx,
        })
      }
    >
      <BagIcon size={size === "lg" ? 18 : 16} />
      Add to cart
    </Button>
  );
}
