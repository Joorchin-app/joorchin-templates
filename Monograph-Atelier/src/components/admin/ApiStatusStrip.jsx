import { useEffect, useState } from "react";
import { getApiServerUrl, listModel } from "@/lib/joorchin-sdk";

export default function ApiStatusStrip({ appId = "", configured = false, user = null }) {
  const [settingsState, setSettingsState] = useState(() => (configured ? "checking" : "failed")); // checking | ok | empty | failed

  useEffect(() => {
    if (!configured) return undefined;
    let active = true;
    listModel("artwork", { limit: 1 })
      .then((rows) => {
        if (active) setSettingsState(Array.isArray(rows) && rows.length > 0 ? "ok" : "empty");
      })
      .catch(() => {
        if (active) setSettingsState("failed");
      });
    return () => {
      active = false;
    };
  }, [configured, appId]);

  const effectiveState = configured ? settingsState : "failed";
  const origin = getApiServerUrl();
  const host = origin.replace(/^https?:\/\//, "");
  const label =
    effectiveState === "ok"
      ? "متصل به api.joorchin.ai — داده‌ها دریافت شد"
      : effectiveState === "empty"
        ? "متصل به api.joorchin.ai — مدل خالی است"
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
