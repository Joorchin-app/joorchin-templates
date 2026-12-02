/**
 * LOCAL PREVIEW SHIM — NOT part of the Joorchin site.
 *
 * This sandbox builds the project into one self-contained HTML file, so the
 * declared images (joorchin/assets.json → public/images/*) are inlined instead
 * of being served from /images/. A Joorchin checkout already ships the real
 * platform helper at this exact path; `scripts/sync-to-joorchin.sh` never
 * copies this file over it.
 */
import declared from "../../joorchin/assets.json";

const modules = import.meta.glob("../../public/images/*.{jpg,jpeg,png,webp,gif,avif}", {
  eager: true,
  import: "default",
});

/** Named source images → bundled data URLs in this preview. Same signature as the platform helper. */
export function image(key, options) {
  if (!Object.prototype.hasOwnProperty.call(declared, key)) throw new Error(`Unknown image key: ${key}`);
  const file = declared[key].file; // "public/images/<name>.jpg"
  const url = modules[`../../${file}`];
  if (!url) throw new Error(`Image ${key} has not been bundled (${file})`);
  return url;
}
