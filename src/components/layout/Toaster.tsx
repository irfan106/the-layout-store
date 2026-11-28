"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useToast } from "@/store/toast";
import { CheckCircleIcon } from "@/components/ds/icons";

const VISIBLE_MS = 3800;

/** One toast at a time, bottom of the screen. Announced politely to screen readers. */
export function Toaster() {
  const toast = useToast((s) => s.toast);
  const dismiss = useToast((s) => s.dismiss);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(dismiss, VISIBLE_MS);
    return () => window.clearTimeout(t);
  }, [toast, dismiss]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      {toast && (
        <div
          key={toast.id}
          role="status"
          className="animate-toast-in pointer-events-auto flex max-w-md items-center gap-4 rounded-control bg-ink py-2 pl-5 pr-2 text-sm text-sheet shadow-riso"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircleIcon className="shrink-0 text-pink" />
            {toast.text}
          </span>
          {toast.href && (
            <Link
              href={toast.href}
              onClick={dismiss}
              className="inline-flex min-h-control items-center rounded-control bg-pink px-4 font-medium text-ink"
            >
              {toast.linkLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
