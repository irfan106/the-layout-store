import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types/order";
import { createId } from "@/lib/id";

export const MAX_QTY = 20;

interface CartState {
  lines: CartLine[];
  addOnIds: string[];
  /** Bumps on every add so the header badge can animate. */
  lastAddedAt: number;
  /** Adds a line, or raises the quantity of an identical one. Returns the line id. */
  add: (line: Omit<CartLine, "lineId">) => string;
  setQty: (lineId: string, qty: number) => void;
  remove: (lineId: string) => void;
  toggleAddOn: (id: string) => void;
  clear: () => void;
}

/** Two lines are the same item when product, options and templates all match. */
function sameItem(a: Omit<CartLine, "lineId">, b: Omit<CartLine, "lineId">): boolean {
  return (
    a.type === b.type &&
    a.refId === b.refId &&
    JSON.stringify(a.selection ?? {}) === JSON.stringify(b.selection ?? {}) &&
    (a.templateIds ?? []).join() === (b.templateIds ?? []).join()
  );
}

const clampQty = (qty: number) => Math.max(1, Math.min(MAX_QTY, Math.round(qty) || 1));

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      addOnIds: [],
      lastAddedAt: 0,
      add: (line) => {
        const existing = get().lines.find((l) => sameItem(l, line));
        if (existing) {
          set((s) => ({
            lastAddedAt: Date.now(),
            lines: s.lines.map((l) =>
              l.lineId === existing.lineId ? { ...l, qty: clampQty(l.qty + line.qty) } : l,
            ),
          }));
          return existing.lineId;
        }
        const lineId = createId();
        set((s) => ({
          lastAddedAt: Date.now(),
          lines: [...s.lines, { ...line, qty: clampQty(line.qty), lineId }],
        }));
        return lineId;
      },
      setQty: (lineId, qty) =>
        set((s) => ({
          lines: s.lines.map((l) => (l.lineId === lineId ? { ...l, qty: clampQty(qty) } : l)),
        })),
      remove: (lineId) => set((s) => ({ lines: s.lines.filter((l) => l.lineId !== lineId) })),
      toggleAddOn: (id) =>
        set((s) => ({
          addOnIds: s.addOnIds.includes(id) ? s.addOnIds.filter((x) => x !== id) : [...s.addOnIds, id],
        })),
      clear: () => set({ lines: [], addOnIds: [] }),
    }),
    {
      name: "thelayout-cart",
      version: 1,
      partialize: (s) => ({ lines: s.lines, addOnIds: s.addOnIds }),
    },
  ),
);

export function cartItemsTotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((n, l) => n + l.qty, 0);
}
