import type { UploadedPhoto } from "@/types/order";
import { dataSource } from "@/lib/api/http";
import { createId } from "@/lib/id";

function readDimensions(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = url;
  });
}

/**
 * Prepares one photo for an order line. Mock mode keeps it in the browser as an
 * object URL. With a backend: ask the API for a presigned URL (R2/S3), PUT the
 * original file there, then save the returned key on the order line.
 */
export async function uploadPhoto(file: File, minLongSidePx: number): Promise<UploadedPhoto> {
  if (dataSource === "api") {
    throw new Error("Direct uploads need the backend. Set NEXT_PUBLIC_DATA_SOURCE=mock for the preview.");
  }
  const url = URL.createObjectURL(file);
  const { width, height } = await readDimensions(url);
  return {
    id: createId(),
    name: file.name,
    url,
    width,
    height,
    lowRes: Math.max(width, height) < minLongSidePx,
  };
}

// Hosts people share photo folders from. Google first: that is what the shop asks for.
const albumHosts = ["drive.google.com", "photos.google.com", "photos.app.goo.gl", "www.icloud.com", "www.dropbox.com"];

/**
 * Checks a shared folder link pasted instead of uploading. Returns the cleaned
 * link, or an error message to show under the field. With a backend, the link
 * is saved on the order and the designer downloads the originals from it.
 */
export function checkAlbumLink(raw: string): { link: string } | { error: string } {
  const value = raw.trim();
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { error: "Paste the full link, starting with https://" };
  }
  if (url.protocol !== "https:" || !albumHosts.includes(url.hostname)) {
    return { error: "Use a Google Drive or Google Photos link (iCloud and Dropbox links work too)." };
  }
  return { link: url.toString() };
}
