import { Link } from "react-router-dom";
import "@/styles/atelier.css";
import "@/styles/admin.css";

const STUDIO_DATA_URL = "https://studio.joorchin.site/6b129a6f225aafd52f75867a/data";

export default function AdminLayout({
  title = "پنل مدیریت آتلیه",
  subtitle = "STUDIO ADMIN // JOORCHIN DATA SYNC",
  configured = false,
  appId = "",
  user = null,
  onLogout = null,
  children,
}) {
  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="admin-header-inner">
          <Link to="/admin" className="admin-brand">
            <span className="admin-brand-mark">MONOGRAPH</span>
            <span className="admin-brand-title">
              {title}
              <small>{subtitle}</small>
            </span>
          </Link>

          <div className="admin-header-actions">
            <span className={`admin-sync-badge ${configured ? "is-online" : ""}`}>
              <span className="admin-sync-dot" aria-hidden="true" />
              {configured ? `متصل به جورچین (${appId.slice(0, 6)}…)` : "حالت پیش‌نمایش محلی"}
            </span>

            <a
              href={STUDIO_DATA_URL}
              target="_blank"
              rel="noreferrer"
              className="admin-btn-sm"
              style={{ textDecoration: "none" }}
            >
              داده‌ها در استودیو جورچین ↗
            </a>

            <Link to="/" className="admin-btn-sm" style={{ textDecoration: "none" }}>
              مشاهده سایت
            </Link>

            {onLogout ? (
              <button type="button" className="admin-btn-sm is-danger" onClick={onLogout}>
                خروج{user?.phoneNumber ? ` (${user.phoneNumber})` : ""}
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="admin-main">{children}</main>

      <footer className="admin-footer">
        <div className="admin-footer-inner">
          <span>MONOGRAPH ATELIER — پنل مدیریت داده‌های جورچین</span>
          <span>همگام‌سازی مستقیم با Joorchin Entities API</span>
        </div>
      </footer>
    </div>
  );
}
