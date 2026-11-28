"use client";

import { useId, useState } from "react";
import type { CartLine, UploadedPhoto } from "@/types/order";
import { Button, Notice } from "@/components/ds";
import { uploadPhoto } from "@/services/uploads";
import { AddPhotoIcon, CloseIcon } from "@/components/ds/icons";

export interface PhotoSlotsProps {
  line: CartLine;
  photos: UploadedPhoto[];
  onChange: (photos: UploadedPhoto[]) => void;
  locked: boolean;
}

/** Upload area for one order line: file picker, thumbnails and a low-resolution check. */
export function PhotoSlots({ line, photos, onChange, locked }: PhotoSlotsProps) {
  const inputId = useId();
  const [reading, setReading] = useState(false);
  const needed = line.photos * line.qty;
  const lowRes = photos.filter((p) => p.lowRes).length;
  const room = Math.max(0, needed - photos.length);

  async function addFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setReading(true);
    const picked = Array.from(files).slice(0, room);
    const added = await Promise.all(picked.map((f) => uploadPhoto(f, line.minPhotoPx)));
    onChange([...photos, ...added]);
    setReading(false);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">
          <span className="font-medium">{photos.length}</span> of {needed} photos added
        </p>
        {!locked && room > 0 && (
          <>
            <input
              id={inputId}
              type="file"
              accept="image/*"
              multiple
              className="peer sr-only"
              onChange={(e) => {
                void addFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <label
              htmlFor={inputId}
              aria-busy={reading || undefined}
              className="inline-flex min-h-control cursor-pointer items-center gap-2 rounded-control border border-ink/25 bg-sheet px-5 text-sm font-medium hover:border-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-berry"
            >
              <AddPhotoIcon className="shrink-0" />
              {reading ? "Reading photos" : photos.length === 0 ? "Choose photos" : "Add more photos"}
            </label>
          </>
        )}
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-control bg-line" aria-hidden>
        <div className="h-full bg-berry transition-[width]" style={{ width: `${Math.min(100, (photos.length / needed) * 100)}%` }} />
      </div>

      {photos.length > 0 && (
        <ul className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
          {photos.map((p) => (
            <li key={p.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={p.name} className="aspect-square w-full rounded-print object-cover" />
              {p.lowRes && (
                <span className="absolute inset-x-1 bottom-1 rounded-print bg-sheet/95 px-1 text-center text-2xs font-medium text-warn">
                  Low resolution
                </span>
              )}
              {!locked && (
                <Button
                  type="button"
                  tone="secondary"
                  size="icon"
                  aria-label={`Remove ${p.name}`}
                  onClick={() => onChange(photos.filter((x) => x.id !== p.id))}
                  className="absolute right-1 top-1"
                >
                  <CloseIcon size={14} />
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}

      {lowRes > 0 && (
        <div className="mt-4">
          <Notice tone="warn">
            {lowRes} {lowRes === 1 ? "photo is" : "photos are"} smaller than {line.minPhotoPx}px on the long side and may
            print blurry. Use the original from your camera roll, not a WhatsApp copy or screenshot.
          </Notice>
        </div>
      )}
    </div>
  );
}
