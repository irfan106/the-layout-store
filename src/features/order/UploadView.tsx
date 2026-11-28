"use client";

import { useState, type FormEvent } from "react";
import type { MagazineTemplate } from "@/types/catalog";
import type { OrderStatus } from "@/types/order";
import { siteConfig } from "@/config/site";
import { Button, ButtonLink, Field, Notice } from "@/components/ds";
import { useOrders } from "@/store/orders";
import { useHydrated } from "@/lib/use-hydrated";
import { inr } from "@/lib/format";
import { LineArt } from "@/features/cart/LineArt";
import { checkAlbumLink } from "@/services/uploads";
import { PhotoSlots } from "./PhotoSlots";
import { BookIcon, CloseIcon, LinkIcon, SendIcon } from "@/components/ds/icons";

const timeline: { status: OrderStatus; label: string }[] = [
  { status: "awaiting_photos", label: "Photos" },
  { status: "designing", label: "Design" },
  { status: "proof_sent", label: "Your approval" },
  { status: "printing", label: "Printing" },
  { status: "shipped", label: "Shipped" },
];

export function UploadView({ templates }: { templates: MagazineTemplate[] }) {
  const hydrated = useHydrated();
  const { orders, lastOrderId, setUploads, setDriveLink, submitPhotos } = useOrders();
  const [note, setNote] = useState("");
  const [linkInput, setLinkInput] = useState("");
  const [linkError, setLinkError] = useState<string>();
  const order = orders.find((o) => o.id === lastOrderId);

  if (!hydrated) return <div aria-busy className="mt-10 h-96 animate-pulse rounded-panel bg-line/60" />;

  if (!order) {
    return (
      <div className="mt-10 rounded-slab bg-blush px-6 py-16 text-center">
        <p className="font-display text-2xl">No order yet</p>
        <p className="mt-2 text-ink-soft">Place an order and this page opens with a photo slot for each product.</p>
        <ButtonLink href="/products/magazine" className="mt-6">
          <BookIcon />
          Make a magazine
        </ButtonLink>
      </div>
    );
  }

  const locked = order.photosSubmitted;
  const current = timeline.findIndex((t) => t.status === order.status);
  const ready = Boolean(order.driveLink) || order.lines.every((l) => (order.uploads[l.lineId]?.length ?? 0) > 0);

  function saveLink(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!order) return;
    const result = checkAlbumLink(linkInput);
    if ("error" in result) {
      setLinkError(result.error);
      return;
    }
    setLinkError(undefined);
    setDriveLink(order.id, result.link);
    setLinkInput("");
  }

  return (
    <div className="mt-6">
      <p className="text-ink-soft">
        Order {order.id}, {inr(order.totals.total)}. Confirmation sent to {order.customer.email}.
      </p>

      <ol aria-label="Order progress" className="mt-8 grid grid-cols-5 gap-2 text-xs sm:text-sm">
        {timeline.map((t, i) => {
          const state = i < current ? "done" : i === current ? "now" : "next";
          return (
            <li
              key={t.status}
              aria-current={state === "now" ? "step" : undefined}
              className={`border-t-4 pt-2 ${state === "next" ? "border-line text-ink-soft" : "border-berry"} ${
                state === "now" ? "font-medium" : ""
              }`}
            >
              {t.label}
              <span className="sr-only">{state === "done" ? ", done" : state === "now" ? ", current step" : ""}</span>
            </li>
          );
        })}
      </ol>

      {locked ? (
        <div className="mt-10">
          <Notice tone="good">
            {order.driveLink ? "Folder link sent to the designer." : "Photos sent to the designer."} We will share your
            preview on WhatsApp at {order.customer.phone} within 3 days.
          </Notice>
        </div>
      ) : (
        <>
          <p className="mt-10 max-w-prose">
            Add your photos for each product below, or share one Google Drive folder with all of them. Originals from
            your camera roll print best. You can send them now or come back later from the link in your email.
          </p>

          <section
            aria-labelledby="drive-title"
            className="mt-8 max-w-2xl rounded-panel border border-line bg-sheet p-5 sm:p-6"
          >
            <h2 id="drive-title" className="font-display text-xl">
              Photos already in Google Drive?
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Set the folder to &ldquo;Anyone with the link&rdquo;, paste the link here and skip uploading one by one.
              We download the originals, so nothing gets compressed.
            </p>
            {order.driveLink ? (
              <div className="mt-4">
                <Notice
                  tone="good"
                  action={
                    <Button type="button" tone="quiet" onClick={() => setDriveLink(order.id, "")}>
                      <CloseIcon />
                      Remove link
                    </Button>
                  }
                >
                  <span className="break-all">Link saved: {order.driveLink}</span>
                </Notice>
              </div>
            ) : (
              <form onSubmit={saveLink} noValidate className="mt-4 flex flex-wrap items-end gap-3">
                <Field
                  label="Folder link"
                  name="drive-link"
                  type="url"
                  inputMode="url"
                  autoComplete="off"
                  placeholder="https://drive.google.com/drive/folders/..."
                  value={linkInput}
                  error={linkError}
                  onChange={(e) => setLinkInput(e.target.value)}
                  className="min-w-0 flex-1 basis-64"
                />
                <Button type="submit" tone="secondary">
                  <LinkIcon />
                  Save link
                </Button>
              </form>
            )}
          </section>
        </>
      )}

      <ul className="mt-8 space-y-6">
        {order.lines.map((l) => (
          <li key={l.lineId} className="rounded-panel border border-line bg-sheet p-5 sm:p-6">
            <div className="mb-5 flex gap-4">
              <LineArt line={l} templates={templates} />
              <div>
                <h2 className="font-display text-lg">
                  {l.name} {l.qty > 1 && <span className="font-sans text-sm text-ink-soft">× {l.qty}</span>}
                </h2>
                <p className="text-sm text-ink-soft">{l.summary}</p>
                {l.templateNames && l.templateNames.length > 0 && (
                  <p className="text-sm text-ink-soft">Templates: {l.templateNames.join(", ")}</p>
                )}
              </div>
            </div>
            <PhotoSlots
              line={l}
              photos={order.uploads[l.lineId] ?? []}
              onChange={(photos) => setUploads(order.id, l.lineId, photos)}
              locked={locked}
            />
          </li>
        ))}
      </ul>

      {!locked && (
        <div className="mt-8 max-w-2xl space-y-5">
          <Field
            label="Notes for the designer"
            name="designer-note"
            multiline
            hint="Names, dates, captions or the order you want photos in."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-4">
            <Button type="button" size="lg" disabled={!ready} onClick={() => submitPhotos(order.id, note.trim() || undefined)}>
              <SendIcon size={18} />
              Send photos to designer
            </Button>
            {!ready && (
              <p className="text-sm text-ink-soft">Add at least one photo for each product, or save a Drive link.</p>
            )}
          </div>
          <p className="text-sm text-ink-soft">
            Stuck? Message us on WhatsApp at {siteConfig.contact.whatsappDisplay} with your order number.
          </p>
        </div>
      )}
    </div>
  );
}
