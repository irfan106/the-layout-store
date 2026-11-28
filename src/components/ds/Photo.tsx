export interface PhotoProps {
  seed: string;
  width: number;
  height: number;
  alt?: string;
  className?: string;
}

/**
 * Placeholder photo for the preview build (Lorem Picsum, seeded so it stays
 * stable). Swap the src for real product shots or next/image later; every
 * placeholder photo goes through here.
 */
export function Photo({ seed, width, height, alt = "", className }: PhotoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`}
      width={width}
      height={height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`block h-full w-full object-cover ${className ?? ""}`}
    />
  );
}
