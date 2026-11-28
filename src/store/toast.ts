import { create } from "zustand";
import { createId } from "@/lib/id";

export interface ToastMessage {
  id: string;
  text: string;
  /** Optional link shown after the text, e.g. View cart. */
  href?: string;
  linkLabel?: string;
}

interface ToastState {
  toast: ToastMessage | null;
  show: (t: Omit<ToastMessage, "id">) => void;
  dismiss: () => void;
}

export const useToast = create<ToastState>()((set) => ({
  toast: null,
  show: (t) => set({ toast: { ...t, id: createId() } }),
  dismiss: () => set({ toast: null }),
}));
