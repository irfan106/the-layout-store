import type { Metadata } from "next";
import { getCombos, getTemplates } from "@/lib/catalog";
import { ComboCard, comboTints } from "@/features/combos/ComboCard";

export const metadata: Metadata = { title: "Gift combos" };

export default async function CombosPage() {
  const [combos, templates] = await Promise.all([getCombos(), getTemplates()]);
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Gift combos</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        Sets put together for birthdays, anniversaries and everything between. You still choose the templates and
        photos for each piece.
      </p>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {combos.map((c, i) => (
          <li key={c.id}>
            <ComboCard combo={c} cover={templates[(i * 3) % templates.length]} tint={comboTints[i % comboTints.length]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
