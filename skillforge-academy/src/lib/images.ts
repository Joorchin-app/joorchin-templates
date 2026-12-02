import declaredJson from "../../joorchin/assets.json";
import bundled from "@/assets/images";

/**
 * `image(key)` — the only way pages reference an image.
 *
 * Keys and their files are declared in `joorchin/assets.json`; the bytes live under
 * `public/images/`. This is the same call site the J-T starter expects, where
 * `@/lib/images` is platform-owned and resolves a key to the managed asset URL.
 *
 * This sandbox adapter exists only because the preview here builds to a single HTML
 * file: instead of a `/images/…` URL it resolves the declared file to its bundled
 * (inlined) copy. A declared key with no bundled file is an error, never a silent fallback.
 */

interface DeclaredImage {
  file: string;
}

const DECLARED = declaredJson as Record<string, DeclaredImage>;
const PREFIX = "public/images/";

export function image(key: string): string {
  if (!Object.prototype.hasOwnProperty.call(DECLARED, key)) throw new Error(`Unknown image key: ${key}`);
  const file = DECLARED[key].file;
  if (!file.startsWith(PREFIX)) throw new Error(`Image ${key} must live under ${PREFIX}`);
  const url = bundled[file.slice(PREFIX.length)];
  if (!url) throw new Error(`Image ${key} (${file}) is declared but not bundled`);
  return url;
}
