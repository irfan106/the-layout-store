import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProducts, getTemplates } from "@/lib/catalog";
import { Configurator } from "@/features/product/Configurator";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  return product ? { title: product.name, description: product.tagline } : {};
}

// params stay inside Suspense so client navigation shows the skeleton at once
// instead of waiting on the server.
export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <div className="mx-auto max-w-page px-5 py-10 sm:px-8 sm:py-14">
      <Suspense fallback={<ProductSkeleton />}>
        {params.then(({ slug }) => (
          <ProductContent slug={slug} />
        ))}
      </Suspense>
    </div>
  );
}

async function ProductContent({ slug }: { slug: string }) {
  const [product, templates] = await Promise.all([getProduct(slug), getTemplates()]);
  if (!product) notFound();
  return <Configurator product={product} templates={templates} />;
}

function ProductSkeleton() {
  return (
    <div aria-busy className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div className="aspect-square animate-pulse rounded-slab bg-blush" />
      <div className="space-y-5">
        <div className="h-12 w-2/3 animate-pulse rounded-field bg-line/70" />
        <div className="h-20 animate-pulse rounded-field bg-line/50" />
        <div className="h-10 w-32 animate-pulse rounded-field bg-line/70" />
        <div className="flex gap-2">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-control w-24 animate-pulse rounded-control bg-line/70" />
          ))}
        </div>
      </div>
    </div>
  );
}
