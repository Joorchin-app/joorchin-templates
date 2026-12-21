import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * Contact info plugin client — the single source for every contact and social
 * datum (Instagram, Telegram, WhatsApp, phone, email, address, postal code,
 * hours ...). Header, footer, contact and about pages all read it from here;
 * never hard-code these values. Import from '@/api/plugins/contact-info'.
 */
import { useEffect, useState } from "react";
import { APP_ID, joorchinResponseError } from "@/api/joorchin";

/** @typedef {'header' | 'footer' | 'contact' | 'about' | 'floating'} ContactPlacement */
/**
 * @typedef {object} ContactChannel
 * @property {string} id
 * @property {string} kind
 * @property {'social' | 'messaging' | 'phone' | 'email' | 'location' | 'hours' | 'web' | 'other'} group
 * @property {string} label
 * @property {string | null} labelEn
 * @property {string} value
 * @property {string | null} href
 * @property {string} icon
 * @property {ContactPlacement[]} placements
 * @property {Record<string, unknown>} data
 * @property {number} sort
 */
/**
 * @typedef {object} ContactInfoBundle
 * @property {string} version
 * @property {string} updatedAt
 * @property {ContactChannel[]} channels
 * @property {Record<ContactPlacement, ContactChannel[]>} byPlacement
 * @property {Record<string, ContactChannel[]>} byKind
 */

/**
 * @typedef {object} ContactInfoState
 * @property {ContactInfoBundle} info
 * @property {ContactChannel[]} channels
 * @property {ContactInfoBundle['byPlacement']} byPlacement
 * @property {ContactInfoBundle['byKind']} byKind
 * @property {boolean} loading
 * @property {unknown} error
 */

function activeAppId() {
  const id = String(APP_ID || "").trim();
  if (!id) {
    const error = new Error("شناسه برنامه (VITE_APP_ID) تنظیم نشده است.");
    error.name = "JoorchinApiError";
    error.status = 0;
    error.code = "missing_app_id";
    throw error;
  }
  return id;
}

function contactInfoBase() {
  return `/api/v1/apps/${encodeURIComponent(activeAppId())}/plugins/contact-info`;
}
/** The server revalidates by ETag; this only spares duplicate calls on one page. */
const FRESH_MS = 60_000;

/** @type {ContactInfoBundle} */
const EMPTY = Object.freeze({
  version: "",
  updatedAt: "",
  channels: [],
  byPlacement: { header: [], footer: [], contact: [], about: [], floating: [] },
  byKind: {},
});

/** @type {ContactInfoBundle | null} */
let cache = null;
let cachedAppId = "";
let cachedAt = 0;
/** @type {Promise<ContactInfoBundle> | null} */
let inflight = null;
let inflightAppId = "";

/**
 * The whole contact bundle: { channels, byPlacement, byKind, version }.
 * Each channel is { id, kind, group, label, value, href, icon, placements, data }.
 * Use `href` for links and `value` for display. Never throws for an empty site.
 * @returns {Promise<ContactInfoBundle>}
 */
export async function getContactInfo() {
  const appId = activeAppId();
  const url = contactInfoBase();
  if (cache && cachedAppId === appId && Date.now() - cachedAt < FRESH_MS) return cache;
  if (inflight && inflightAppId === appId) return inflight;
  inflightAppId = appId;
  inflight = (async () => {
    const res = await fetch(url);
    if (!res.ok)
      throw joorchinResponseError(res.status, await res.text().catch(() => ""));
    cache = await res.json();
    cachedAppId = appId;
    cachedAt = Date.now();
    return cache;
  })().finally(() => {
    if (inflightAppId === appId) inflight = null;
  });
  return inflight;
}

/**
 * Channels for one place (`header|footer|contact|about|floating`), or all.
 * @param {ContactPlacement} [placement]
 * @returns {Promise<ContactChannel[]>}
 */
export async function getContactChannels(placement) {
  const bundle = await getContactInfo();
  return placement ? bundle.byPlacement[placement] || [] : bundle.channels;
}

/**
 * First channel of a kind (e.g. 'instagram', 'phone', 'address'), or null.
 * @param {string} kind
 * @returns {Promise<ContactChannel | null>}
 */
export async function getContactChannel(kind) {
  const bundle = await getContactInfo();
  return (bundle.byKind[kind] || [])[0] || null;
}

/**
 * React hook: { info, channels, byPlacement, byKind, loading, error }.
 * Renders as empty (never undefined) while loading or on failure.
 * @returns {ContactInfoState}
 */
export function useContactInfo() {
  const [state, setState] = useState({
    info: cache || EMPTY,
    loading: !cache,
    error: null,
  });
  useEffect(() => {
    let live = true;
    getContactInfo()
      .then((info) => {
        if (live) setState({ info, loading: false, error: null });
      })
      .catch((error) => {
        if (live) setState({ info: EMPTY, loading: false, error });
      });
    return () => {
      live = false;
    };
  }, []);
  const { info } = state;
  return {
    info,
    channels: info.channels,
    byPlacement: info.byPlacement,
    byKind: info.byKind,
    loading: state.loading,
    error: state.error,
  };
}

/** Test seam: forget the in-memory copy. */
export function resetContactInfoCache() {
  cache = null;
  cachedAppId = "";
  cachedAt = 0;
  inflight = null;
  inflightAppId = "";
}
