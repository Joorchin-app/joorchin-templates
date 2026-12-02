import { IMAGE_MANIFEST, type ImageKey } from "@/config/images";

export type { ImageKey };
export type ImageOptions = { width?: number; height?: number };

/**
 * Resolve a declared image key to a URL, mirroring J-T's `image(key, options)`:
 * unknown keys throw instead of silently rendering a broken <img>.
 */
export function image(key: ImageKey, options: ImageOptions = {}): string {
  const entry: { file?: string; src?: string } | undefined = IMAGE_MANIFEST[key];
  if (!entry) throw new Error(`Unknown image key: ${key}`);

  if (entry.file) return entry.file;

  const width = options.width ?? 1200;
  const height = options.height ?? Math.round(width * 0.75);
  const url = new URL(entry.src as string);
  url.searchParams.set("auto", "compress");
  url.searchParams.set("cs", "tinysrgb");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("h", String(height));
  return url.toString();
}

export const imageAlt = (key: ImageKey): string => IMAGE_MANIFEST[key].alt;
