import type { Metadata } from "next";
import { getTemplates } from "@/lib/catalog";
import { MagazineCover } from "@/components/art";
import { ButtonLink } from "@/components/ds";
import { BookIcon } from "@/components/ds/icons";

export const metadata: Metadata = { title: "Magazine templates" };

export default async function TemplatesPage() {
  const templates = await getTemplates();
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <h1 className="font-display text-3xl sm:text-4xl">Magazine templates</h1>
          <p className="mt-4 text-lg text-ink-soft">
            Each template sets the cover style, colours and page layouts. Choose a few and we mix them through your
            magazine.
          </p>
        </div>
        <ButtonLink href="/products/magazine" size="lg">
          <BookIcon size={18} />
          Make a magazine
        </ButtonLink>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {templates.map((t) => (
          <li key={t.id}>
            <MagazineCover template={t} />
            <h2 className="mt-3 font-medium">{t.name}</h2>
            <p className="text-sm text-ink-soft">{t.mood}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
