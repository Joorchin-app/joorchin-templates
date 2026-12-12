import { useCallback, useEffect, useState } from "react";
import { getPreviewToken, isOwnerStudioPreview } from "@/api/auth";
import { isJoorchinConfigured, sdkAuth } from "@/lib/joorchin-sdk";

const CHANGE_EVENTS = ["joorchin:preview-auth-ready", "storage"];

/**
 * Who may write editorial records (artworks, prints, services, series) right now.
 *
 * The declared model permissions are `owner`-only for create/update/delete and
 * `public` for read, so a signed-out visitor or a plain preview iframe gets a
 * 401/403 from the server even though the forms are visible. This hook lets the
 * UI say that up front and point at the owner sign-in, instead of letting an
 * owner discover it through a failed save.
 *
 * It is display logic only: the server remains authoritative.
 */
export function useStudioWriter() {
  const configured = isJoorchinConfigured();

  const read = useCallback(() => {
    if (!configured) return { configured: false, canWrite: false, mode: "unconfigured" };
    if (typeof window === "undefined") return { configured: true, canWrite: false, mode: "signed-out" };
    if (isOwnerStudioPreview() && getPreviewToken()) {
      return { configured: true, canWrite: true, mode: "studio-preview" };
    }
    if (sdkAuth.hasSession()) return { configured: true, canWrite: true, mode: "session" };
    return { configured: true, canWrite: false, mode: "signed-out" };
  }, [configured]);

  const [state, setState] = useState(read);

  useEffect(() => {
    const sync = () => setState(read());
    sync();
    for (const event of CHANGE_EVENTS) window.addEventListener(event, sync);
    return () => {
      for (const event of CHANGE_EVENTS) window.removeEventListener(event, sync);
    };
  }, [read]);

  const refresh = useCallback(() => setState(read()), [read]);

  return { ...state, refresh };
}

/** Owner sign-in target for this site (the plugin's staff login page). */
export const STUDIO_LOGIN_PATH = "/admin/login";

export default useStudioWriter;
