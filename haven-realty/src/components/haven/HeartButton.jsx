import { useSyncExternalStore } from "react";
import { FAVORITES } from "@/lib/favorites";
import { useLang } from "@/lib/haven-i18n";
import Icon from "./Icon";

export function useFavorites() {
  const list = useSyncExternalStore(FAVORITES.subscribe, FAVORITES.getSnapshot, FAVORITES.getSnapshot);
  return list;
}

/** Toast bus — a lightweight host lives in Layout; any component can publish. */
export function publishToast(message) {
  window.dispatchEvent(new CustomEvent("haven:toast", { detail: message }));
}

export function ToastHost() {
  const { t } = useLang();
  const onToast = (e) => {
    const host = document.getElementById("havenToast");
    if (!host) return;
    host.querySelector(".toast-msg").textContent = String(e.detail || "");
    host.classList.add("show");
    clearTimeout(host._timer);
    host._timer = setTimeout(() => host.classList.remove("show"), 2600);
  };
  window.addEventListener("haven:toast", onToast);
  return (
    <div id="havenToast" className="toast" role="status">
      <span className="toast-dot"><Icon name="check" /></span>
      <span className="toast-msg" />
    </div>
  );
}

export function HeartButton({ id, label, className = "" }) {
  const { t } = useLang();
  const list = useFavorites();
  const saved = list.includes(id);
  return (
    <button
      type="button"
      className={`heart ${saved ? "active" : ""} ${className}`}
      aria-pressed={saved}
      aria-label={label || (saved ? t("toast.removed") : t("toast.saved"))}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = FAVORITES.toggle(id);
        publishToast(added ? t("toast.saved") : t("toast.removed"));
      }}
    >
      <Icon name="heart" />
      {saved ? <span className="heart-fill" /> : null}
    </button>
  );
}
