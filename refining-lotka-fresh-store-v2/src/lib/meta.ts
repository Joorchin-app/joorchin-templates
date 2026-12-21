import { useEffect } from "react";

/**
 * Sets the document title and meta description for the current route.
 * Replaces the old pattern of rendering a <title> element inside the page
 * body, which browsers honour by discarding the real document title and
 * leaving it empty on product pages.
 *
 * Open Graph / Twitter tags mirror the same values (and the page image when
 * given) so social previews carry page-specific text instead of the
 * site-wide defaults baked into index.html.
 */
export function setPageMeta(title: string, description?: string, image?: string) {
  document.title = title;
  const set = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };
  set('meta[property="og:title"]', title);
  set('meta[name="twitter:title"]', title);
  if (description) {
    set('meta[name="description"]', description);
    set('meta[property="og:description"]', description);
    set('meta[name="twitter:description"]', description);
  }
  if (image) {
    set('meta[property="og:image"]', image);
    set('meta[name="twitter:image"]', image);
  }
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    setPageMeta(title, description);
  }, [title, description]);
}

/**
 * Injects a JSON-LD structured-data script into <head> for the lifetime of
 * the caller, keyed by `id`. Callers pass data mirrored from what the page
 * visibly renders (loaded store records / content blocks — the single
 * source), and the script is removed on unmount so schemas never leak
 * across routes. Re-renders with identical data leave the tag untouched.
 */
export function useJsonLd(id: string, data: Record<string, unknown> | null) {
  const text = data ? JSON.stringify(data) : null;
  useEffect(() => {
    if (!text) return;
    let el = document.querySelector<HTMLScriptElement>(
      `script[data-lotka-jsonld="${id}"]`,
    );
    if (!el) {
      el = document.createElement("script");
      el.type = "application/ld+json";
      el.dataset.lotkaJsonld = id;
      document.head.appendChild(el);
    }
    if (el.textContent !== text) el.textContent = text;
    return () => {
      el?.remove();
    };
  }, [id, text]);
}
