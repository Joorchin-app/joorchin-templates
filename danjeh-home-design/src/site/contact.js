/**
 * Studio contact layer — the `contact-info` plugin.
 *
 * Every phone, WhatsApp, email, Instagram, address, map-pin and opening-hours
 * datum on this site comes from the `contact-info` plugin declared in
 * `joorchin/plugins.json`. Joorchin writes that plugin's client
 * (`src/api/plugins/contact-info.*`) on install, so the client is not part of
 * this scaffold: it is discovered here without a static import and local
 * previews simply start with no channels. Pages render nothing for a kind
 * that is absent — the studio enters the real channels in Joorchin after
 * import (see docs/REPOSITORY_CONTRACT.md, "Contact and social links", and
 * docs/PLATFORM_CHANGES.md). Nothing contact-related is hard-coded here.
 */
import { useQuery } from "@tanstack/react-query";
import { APP_ID } from "@/api/joorchin";

/** The delivered client appears here after the plugin is installed. */
const CLIENTS = import.meta.glob("/src/api/plugins/contact-info.{js,jsx,mjs,ts,tsx}");

function loadClient() {
  const loader = Object.values(CLIENTS)[0];
  return loader ? loader().catch(() => null) : Promise.resolve(null);
}

/**
 * Raw plugin bundle (`{ byPlacement, byKind }`), or `null` while the plugin
 * client is absent (local preview) or still loading. The query only wraps
 * the plugin call with the platform's short-lived staleness window — no
 * long-lived cache of our own is layered on top of the plugin's ETag
 * revalidation.
 */
export function useContactBundle() {
  return useQuery({
    queryKey: ["joorchin", APP_ID, "plugin", "contact-info", "bundle"],
    staleTime: 30_000,
    queryFn: async () => {
      const mod = await loadClient();
      return mod?.getContactInfo ? await mod.getContactInfo() : null;
    },
  });
}

const trim = (value) => String(value ?? "").trim() || null;

/** First channel of `kind` as `{ value, href, data }`, or null when absent. */
function channel(bundle, kind) {
  const list = bundle?.byKind?.[kind];
  const first = Array.isArray(list) ? list[0] : null;
  if (!first) return null;
  return { value: trim(first.value), href: trim(first.href), data: first.data ?? null };
}

/** A single-language channel value wrapped for the bilingual text() helper. */
const single = (value) => (value ? { en: value, fa: value } : null);

/** Coordinates carried in `data` by the map or address channel. */
function coordinates(channels) {
  for (const kind of ["map", "address"]) {
    const data = channels[kind]?.data ?? {};
    const lat = Number(data.lat ?? data.latitude);
    const lng = Number(data.lng ?? data.lon ?? data.longitude);
    if (Number.isFinite(lat) && Number.isFinite(lng)) return { mapLat: lat, mapLng: lng };
  }
  return { mapLat: null, mapLng: null };
}

/** Instagram handle for display, from the value or the safe href. */
function instagramHandle(channel) {
  const raw = channel?.value;
  if (!raw) return null;
  const handle = raw.includes("/")
    ? String(raw).replace(/\/+$/, "").split("/").pop()
    : String(raw);
  return trim(handle.replace(/^@+/, ""));
}

/**
 * The studio shape the pages render, mapped from the plugin bundle. Every
 * field is `null` while the owner has not entered that kind yet.
 */
export function studioFromBundle(bundle) {
  const c = {
    instagram: channel(bundle, "instagram"),
    whatsapp: channel(bundle, "whatsapp"),
    phone: channel(bundle, "phone"),
    email: channel(bundle, "email"),
    address: channel(bundle, "address"),
    hours: channel(bundle, "hours"),
  };
  return {
    ...coordinates(c),
    phone: c.phone?.value ?? null,
    phoneHref: c.phone?.href ?? null,
    whatsapp: c.whatsapp?.value ?? null,
    whatsappHref: c.whatsapp?.href ?? null,
    email: c.email?.value ?? null,
    emailHref: c.email?.href ?? null,
    instagramHandle: instagramHandle(c.instagram),
    instagramUrl: c.instagram?.href ?? null,
    address: single(c.address?.value),
    postalCode:
      trim(c.address?.data?.postalCode ?? c.address?.data?.postal_code) ??
      channel(bundle, "postal_code")?.value ??
      null,
    hours: single(c.hours?.value),
  };
}
