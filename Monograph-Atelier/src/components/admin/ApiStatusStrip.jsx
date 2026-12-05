import { useEffect, useState } from "react";
import { getPublicSiteSettings } from "@/api/joorchin";

/**
 * Owner-facing connection status for the Studio admin.
 *
 * Shows exactly which Joorchin deployment the app talks to. The API origin is
 * deployment configuration (`https://api.joorchin.ai` in the shipped `.env`),
 * never a literal URL in application code: the SDK calls `/api/v1/...`
 * relative to the page origin and the platform (or the standalone dev proxy)
 * forwards it to the matching Core.
 */
const DEFAULT_API_ORIGIN = "https://api.joorchin.ai";

/** Human-readable origin of the API this page is served against. */
function resolveApiOrigin() {
  if (typeof window === "undefined" || !window.location?.origin) return DEFAULT_API_ORIGIN;
  // Hosted previews and published sites serve `/api/v1` from the same origin,
  // so the platform origin *is* the API origin. The default is only a label
  // for static/SSR rendering, never a request target.
  return window.location.origin;
}

export default function ApiStatusStrip({ appId = "", configured = false, user = null }) {
  const [settingsState, setSettingsState] = useState(() => (configured ? "checking" : "failed")); // checking | ok | failed

  useEffect(() => {
    if (!configured) return undefined;
    let active = true;
    getPublicSiteSettings()
      .then((settings) => {
        if (active) setSettingsState(settings && Object.keys(settings).length ? "ok" : "empty");
      })
      .catch(() => {
        if (active) setSettingsState("failed");
      });
    return () => {
      active = false;
    };
  }, [configured, appId]);

  const effectiveState = configured ? settingsState : "failed";
  const origin = resolveApiOrigin();
  const host = origin.replace(/^https?:\/\//, "");
  const label =
    effectiveState === "ok"
      ? "متصل — تنظیمات عمومی دریافت شد"
      : effectiveState === "empty"
        ? "متصل — تنظیمات عمومی خالی است"
        : effectiveState === "checking"
          ? "در حال بررسی اتصال..."
          : "بدون اتصال";

  return (
    <div className="admin-api-strip" role="status" aria-live="polite">
      <span className={`admin-sync-badge ${configured && effectiveState !== "failed" ? "is-online" : ""}`}>
        <span className="admin-sync-dot" aria-hidden="true" />
        {label}
      </span>
      <span className="admin-api-cell">
        <span className="admin-api-key">API</span>
        <code dir="ltr">{host}</code>
      </span>
      <span className="admin-api-cell">
        <span className="admin-api-key">APP</span>
        <code dir="ltr">{configured ? appId : "not configured"}</code>
      </span>
      <span className="admin-api-cell">
        <span className="admin-api-key">SESSION</span>
        <code dir="ltr">{user?.phoneNumber || (configured ? "owner / staff" : "preview")}</code>
      </span>
      <span className="admin-api-cell admin-api-note">
        <span className="admin-api-key">ENDPOINTS</span>
        <code dir="ltr">/api/v1/apps/{configured ? appId : "{appId}"}/entities/*</code>
      </span>
    </div>
  );
}
