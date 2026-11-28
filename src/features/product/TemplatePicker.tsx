"use client";

import type { MagazineTemplate } from "@/types/catalog";
import { MagazineCover } from "@/components/art";

export interface TemplatePickerProps {
  templates: MagazineTemplate[];
  picks: number;
  value: string[];
  onChange: (ids: string[]) => void;
}

export function TemplatePicker({ templates, picks, value, onChange }: TemplatePickerProps) {
  const full = value.length >= picks;
  const left = picks - value.length;

  function toggle(id: string) {
    if (value.includes(id)) onChange(value.filter((x) => x !== id));
    else if (!full) onChange([...value, id]);
  }

  return (
    <fieldset>
      <legend className="text-sm font-medium">Templates</legend>
      <p className="mb-3 mt-1 text-sm text-ink-soft" aria-live="polite">
        {left > 0
          ? `This size and page count come with ${picks} templates. Choose ${left} more.`
          : `All ${picks} chosen. Tap one to remove it and pick another.`}
      </p>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {templates.map((t) => {
          const selected = value.includes(t.id);
          const order = value.indexOf(t.id) + 1;
          return (
            <li key={t.id}>
              <button
                type="button"
                aria-pressed={selected}
                disabled={!selected && full}
                onClick={() => toggle(t.id)}
                className="group relative block w-full rounded-field p-1.5 text-left outline-offset-2 transition-[background-color,transform] duration-300 ease-paper hover:-translate-y-1 disabled:opacity-40 disabled:hover:translate-y-0 aria-pressed:bg-berry"
              >
                <MagazineCover template={t} />
                {selected && (
                  <span className="absolute right-3 top-3 inline-flex animate-pop-in h-6 min-w-6 items-center justify-center rounded-control bg-sheet px-1 text-xs font-medium text-berry">
                    <span className="sr-only">Chosen, number </span>
                    {order}
                  </span>
                )}
                <span className="mt-1.5 block truncate px-0.5 text-xs group-aria-pressed:text-sheet">{t.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
