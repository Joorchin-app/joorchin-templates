import { APP_ID as SDK_APP_ID } from "@/api/joorchin";
function normalizeBase(value) {
  const raw = (value ?? "").trim();
  if (!raw || raw === "/") return "";
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withSlash.endsWith("/") ? withSlash.slice(0, -1) : withSlash;
}
const BASE = normalizeBase(import.meta.env.VITE_BASE);
function asset(path) {
  const raw = String(path ?? "").trim();
  if (!raw) return BASE || "/";
  if (raw.startsWith(import.meta.env.BASE_URL)) return raw;
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("//")) return raw;
  const clean = raw.replace(/^\/+/, "");
  return `${BASE}/${clean}`;
}
const APP_ID = SDK_APP_ID || null;
const SERVER_URL = null;
const SETUP_MESSAGE = "\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC Joorchin \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A (Joorchin app id / VITE_JOORCHIN_SERVER_URL). \u062F\u0631 \u0627\u06CC\u0646 \u062D\u0627\u0644\u062A \u0646\u0648\u0634\u062A\u0646\u200C\u0647\u0627 \u0641\u0642\u0637 \u062F\u0631 \u067E\u0627\u06CC\u06AF\u0627\u0647\u200C\u062F\u0627\u062F\u0647\u0654 \u0645\u062D\u0644\u06CC \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F\u060C \u067E\u06CC\u0627\u0645\u06A9 \u0648 \u062F\u0631\u06AF\u0627\u0647 \u067E\u0631\u062F\u0627\u062E\u062A \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0646\u0645\u0627\u06CC\u0634\u06CC \u0639\u0645\u0644 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F \u0648 \u0647\u06CC\u0686 \u067E\u0627\u0633\u062E \u0645\u0648\u0641\u0642\u06CC \u0633\u0627\u062E\u062A\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.";
function joorchinStatus() {
  const configured = Boolean(APP_ID && SERVER_URL);
  return {
    configured,
    serverUrl: SERVER_URL,
    appId: APP_ID,
    mode: configured ? "live" : "local",
    base: BASE,
    setup: configured ? null : SETUP_MESSAGE
  };
}
export {
  APP_ID,
  BASE,
  SERVER_URL,
  SETUP_MESSAGE,
  asset,
  joorchinStatus
};
