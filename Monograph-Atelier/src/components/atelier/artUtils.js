import { image } from "@/lib/images";

/** Resolve a stored artwork's image URL. Custom CMS plates may carry a URL. */
export function resolveArtworkImage(artwork, options) {
  if (artwork?.imageUrl) {
    const url = String(artwork.imageUrl);
    if (
      typeof window !== "undefined" &&
      window.__JOORCHIN_DEV_API_ORIGIN__ &&
      url.startsWith("/assets/")
    ) {
      return `${window.__JOORCHIN_DEV_API_ORIGIN__}${url}`;
    }
    return url;
  }
  return resolveImageKey(artwork?.imageKey || "plate_01", options);
}

export function resolveImageKey(key, options) {
  try {
    return image(key, options);
  } catch {
    return FALLBACK_IMAGE;
  }
}

/** Persian digits, preserving non-digit characters. */
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
export function toFaDigits(value) {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** Fallback image for <img onError> using a data URI (no external dependency). */
export const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">` +
      `<rect width="1200" height="900" fill="#0C0C0C"/>` +
      `<rect x="1" y="1" width="1198" height="898" fill="none" stroke="#B9A594" stroke-opacity="0.35"/>` +
      `<g stroke="#B9A594" stroke-opacity="0.25"><path d="M0 225H1200M0 450H1200M0 675H1200M300 0V900M600 0V900M900 0V900"/></g>` +
      `<text x="600" y="440" fill="#B9A594" font-family="monospace" font-size="26" letter-spacing="8" text-anchor="middle">MONOGRAPH ATELIER</text>` +
      `<text x="600" y="485" fill="#8C8881" font-family="monospace" font-size="14" letter-spacing="4" text-anchor="middle">IMAGE UNAVAILABLE</text>` +
      `</svg>`,
  );

export function handleImageError(event) {
  const target = event.currentTarget;
  if (target.src !== FALLBACK_IMAGE) target.src = FALLBACK_IMAGE;
}

export function triggerShutter() {
  const flash = document.getElementById("hero-shutter-flash");
  if (!flash) return;
  flash.classList.remove("shutter-triggered");
  // force reflow so the animation can re-trigger
  void flash.offsetWidth;
  flash.classList.add("shutter-triggered");
}
