import { image } from "@/lib/images";
import declaredAssets from "../../joorchin/assets.json";

const VALID_KEYS = new Set(Object.keys(declaredAssets));

/**
 * Safely resolve a declared managed image key to a URL string via `@/lib/images`.
 * Falls back to a valid declared key if a dynamic record holds an unknown key.
 * During local dev with `scripts/dev-mock.mjs` (which sets a synthetic app id
 * before Joorchin asset import), falls back to the declared `public/` asset URL.
 * @param {string | undefined | null} key
 * @param {string} [fallback="hero"]
 * @param {{width?: number, format?: "webp" | "avif" | "jpeg" | "png"}} [options]
 * @returns {string}
 */
export function managedImage(key, fallback = "hero", options = { width: 1200, format: "webp" }) {
  const safeKey =
    typeof key === "string" && VALID_KEYS.has(key)
      ? key
      : VALID_KEYS.has(fallback)
        ? fallback
        : "hero";
  try {
    return image(safeKey, options);
  } catch (err) {
    if (import.meta.env?.DEV) {
      const file = declaredAssets[safeKey]?.file;
      if (typeof file === "string" && file.startsWith("public/")) {
        return `${import.meta.env.BASE_URL}${file.slice("public/".length)}`;
      }
    }
    throw err;
  }
}

/**
 * List of declared asset keys suitable for editorial selection in Dashboard.
 */
export const EDITORIAL_ASSET_KEYS = Object.keys(declaredAssets).filter(
  (k) => k !== "sample",
);

/**
 * Create a stable URL-safe heading id for article Table of Contents anchors.
 * @param {string} text
 * @param {number} index
 */
function headingId(text, index) {
  const ascii = text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return ascii ? `sec-${index}-${ascii.slice(0, 32)}` : `sec-${index}`;
}

/**
 * Parse lightweight markdown-like article text (`## Heading`, `- bullet`, paragraphs)
 * into structured blocks plus a Table of Contents array.
 * @param {string} raw
 */
export function parseEditorialBody(raw) {
  const text = String(raw || "").trim();
  if (!text) return { blocks: [], toc: [] };

  const lines = text.split(/\r?\n/);
  /** @type {Array<{type: "heading", id: string, text: string} | {type: "paragraph", text: string} | {type: "list", items: string[]}>} */
  const blocks = [];
  /** @type {Array<{id: string, text: string}>} */
  const toc = [];
  /** @type {string[]} */
  let currentList = [];
  /** @type {string[]} */
  let currentPara = [];
  let headingIdx = 0;

  const flushPara = () => {
    if (currentPara.length) {
      blocks.push({ type: "paragraph", text: currentPara.join(" ") });
      currentPara = [];
    }
  };
  const flushList = () => {
    if (currentList.length) {
      blocks.push({ type: "list", items: [...currentList] });
      currentList = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith("## ")) {
      flushPara();
      flushList();
      const headingText = line.slice(3).trim();
      if (headingText) {
        headingIdx += 1;
        const id = headingId(headingText, headingIdx);
        blocks.push({ type: "heading", id, text: headingText });
        toc.push({ id, text: headingText });
      }
      continue;
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      flushPara();
      const item = line.slice(2).trim();
      if (item) currentList.push(item);
      continue;
    }
    flushList();
    currentPara.push(line);
  }

  flushPara();
  flushList();
  return { blocks, toc };
}

/**
 * Format category/enum labels using dictionary maps with clean fallback.
 * @param {Record<string, string>} map
 * @param {string | undefined} key
 */
export function labelOf(map, key) {
  if (!key) return "";
  return map[key] || String(key).replace(/[_-]+/g, " ");
}
