import type { Faq } from "@/types/catalog";
import { PlusIcon } from "@/components/ds/icons";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="disclosure group py-1">
          <summary className="flex min-h-control cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium transition-colors hover:text-berry [&::-webkit-details-marker]:hidden">
            {f.q}
            <PlusIcon size={20} className="shrink-0 text-berry transition-transform duration-300 ease-paper group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pb-5 text-ink-soft opacity-0 transition-opacity duration-500 ease-paper group-open:opacity-100">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
