import { ArrowLeft, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

export function LoadingState({ label = "در حال دریافت اطلاعات فروشگاه…", compact = false }) {
  return (
    <div className={`fh-state ${compact ? "fh-state--compact" : ""}`} role="status" aria-live="polite">
      <span className="fh-state__mark" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

function EmptyState({ title, body, action, to }) {
  return (
    <div className="fh-empty-state">
      <span className="fh-empty-state__rule" aria-hidden="true" />
      <h3>{title}</h3>
      {body ? <p>{body}</p> : null}
      {action && to ? (
        <Link className="fh-text-link" to={to}>
          {action}<ArrowLeft aria-hidden="true" size={17} strokeWidth={1.6} />
        </Link>
      ) : null}
    </div>
  );
}

export default EmptyState;

export function ErrorState({ message, onRetry, compact = false }) {
  return (
    <div className={`fh-error-state ${compact ? "fh-error-state--compact" : ""}`} role="alert">
      <p>{message || "دریافت اطلاعات انجام نشد. اتصال و تنظیمات فروشگاه را بررسی کنید."}</p>
      {onRetry ? (
        <button type="button" className="fh-text-link" onClick={onRetry}>
          <RefreshCw aria-hidden="true" size={16} strokeWidth={1.6} />
          تلاش دوباره
        </button>
      ) : null}
    </div>
  );
}
