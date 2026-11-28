import type { Order, OrderDraft } from "@/types/order";
import { apiPost, dataSource } from "@/lib/api/http";

/**
 * Creates an order. In mock mode it only builds the object; the caller keeps it
 * in local storage. With a backend this becomes POST /orders, which must
 * re-price every line from ids and return a Razorpay order id for payment.
 */
export async function createOrder(draft: OrderDraft): Promise<Order> {
  if (dataSource === "api") return apiPost<Order>("/orders", draft);

  const id = `TL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  return {
    ...draft,
    id,
    createdAt: new Date().toISOString(),
    status: "awaiting_photos",
    uploads: {},
    photosSubmitted: false,
  };
}
