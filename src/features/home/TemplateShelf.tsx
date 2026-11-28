import Link from "next/link";
import type { MagazineTemplate } from "@/types/catalog";
import { MagazineCover } from "@/components/art";
import { Marquee } from "@/components/ds";

export interface TemplateShelfProps {
  templates: MagazineTemplate[];
  reverse?: boolean;
  label: string;
}

/**
 * Magazine covers standing on a wooden picture ledge, drifting past like a
 * newsstand rack. Each item carries its own piece of ledge, so the shelf
 * reads as one continuous plank while it scrolls.
 */
export function TemplateShelf({ templates, reverse, label }: TemplateShelfProps) {
  return (
    <Marquee reverse={reverse} label={label}>
      {templates.map((t) => (
        <Link key={t.id} href="/templates" className="group block shrink-0">
          <div className="px-4 pt-4 sm:px-5">
            <div className="w-36 transition-transform duration-500 ease-paper group-hover:-translate-y-3 sm:w-44">
              <MagazineCover template={t} />
            </div>
          </div>
          {/* ledge: lit top face, then the front lip */}
          <div aria-hidden className="-ml-px h-2 bg-[color-mix(in_srgb,var(--color-frame-wood)_55%,var(--color-sheet))]" />
          <div aria-hidden className="-ml-px h-3.5 border-b-2 border-ink/15 bg-frame-wood" />
          <p className="px-4 pt-3 text-sm transition-colors group-hover:text-berry sm:px-5">{t.name}</p>
        </Link>
      ))}
    </Marquee>
  );
}
