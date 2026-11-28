import type { ProductKind, Selection } from "./catalog";

/** A cart line keeps a snapshot so the cart renders without refetching. The
 *  server must re-price from ids at checkout once a backend exists. */
export interface CartLine {
  lineId: string;
  type: "product" | "combo";
  refId: string;
  name: string;
  summary: string;
  kind: ProductKind;
  selection?: Selection;
  templateIds?: string[];
  templateNames?: string[];
  unitPrice: number;
  qty: number;
  photos: number;
  minPhotoPx: number;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export type ShippingMethod = "standard" | "express";

export type OrderStatus =
  | "awaiting_payment"
  | "paid"
  | "awaiting_photos"
  | "designing"
  | "proof_sent"
  | "printing"
  | "shipped"
  | "delivered";

export interface UploadedPhoto {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  lowRes: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: Customer;
  lines: CartLine[];
  addOnIds: string[];
  shipping: ShippingMethod;
  totals: { items: number; addOns: number; shipping: number; total: number };
  uploads: Record<string, UploadedPhoto[]>;
  /** Shared Google Drive / Google Photos folder, as an alternative to uploading here. */
  driveLink?: string;
  /** Names, dates, captions or photo order for the designer. */
  designerNote?: string;
  photosSubmitted: boolean;
}

export type OrderDraft = Omit<
  Order,
  "id" | "createdAt" | "status" | "uploads" | "driveLink" | "designerNote" | "photosSubmitted"
>;
