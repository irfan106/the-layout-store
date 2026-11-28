import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order, UploadedPhoto } from "@/types/order";

/** Demo-only order history kept in the browser until a backend exists.
 *  Object URLs in uploads do not survive a reload; that is expected here. */
interface OrdersState {
  orders: Order[];
  lastOrderId: string | null;
  save: (order: Order) => void;
  setUploads: (orderId: string, lineId: string, photos: UploadedPhoto[]) => void;
  setDriveLink: (orderId: string, link: string) => void;
  submitPhotos: (orderId: string, designerNote?: string) => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      lastOrderId: null,
      save: (order) => set((s) => ({ orders: [order, ...s.orders], lastOrderId: order.id })),
      setUploads: (orderId, lineId, photos) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId ? { ...o, uploads: { ...o.uploads, [lineId]: photos } } : o,
          ),
        })),
      setDriveLink: (orderId, link) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === orderId ? { ...o, driveLink: link } : o)),
        })),
      submitPhotos: (orderId, designerNote) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId ? { ...o, designerNote, photosSubmitted: true, status: "designing" } : o,
          ),
        })),
    }),
    {
      name: "thelayout-orders",
      // Blob URLs die on reload, so never persist uploads.
      partialize: (s) => ({
        lastOrderId: s.lastOrderId,
        orders: s.orders.map((o) => ({ ...o, uploads: {} })),
      }),
    },
  ),
);
