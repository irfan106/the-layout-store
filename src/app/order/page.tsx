import type { Metadata } from "next";
import { getTemplates } from "@/lib/catalog";
import { UploadView } from "@/features/order/UploadView";

export const metadata: Metadata = { title: "Your order" };

// Demo route: reads the latest order from this browser. With a backend this
// becomes /orders/[id] behind a signed link sent by email and WhatsApp.
export default async function OrderPage() {
  const templates = await getTemplates();
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Your order</h1>
      <UploadView templates={templates} />
    </div>
  );
}
