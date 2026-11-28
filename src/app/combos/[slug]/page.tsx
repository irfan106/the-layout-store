import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCombo, getCombos, getTemplates } from "@/lib/catalog";
import { ComboBuilder } from "@/features/combos/ComboBuilder";

export async function generateStaticParams() {
  const combos = await getCombos();
  return combos.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/combos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const combo = await getCombo(slug);
  return combo ? { title: combo.name, description: combo.blurb } : {};
}

export default function ComboPage({ params }: PageProps<"/combos/[slug]">) {
  return (
    <div className="mx-auto max-w-page px-5 py-10 sm:px-8 sm:py-14">
      <Suspense fallback={<div aria-busy className="aspect-[4/3] animate-pulse rounded-slab bg-blush lg:w-1/2" />}>
        {params.then(({ slug }) => (
          <ComboContent slug={slug} />
        ))}
      </Suspense>
    </div>
  );
}

async function ComboContent({ slug }: { slug: string }) {
  const [combo, templates] = await Promise.all([getCombo(slug), getTemplates()]);
  if (!combo) notFound();
  return <ComboBuilder combo={combo} templates={templates} />;
}
