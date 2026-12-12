import { Link } from "react-router-dom";
import { triggerShutter } from "./artUtils";
import { useContactInfo } from "@/api/plugins/contact-info";

const FOOTER_LINKS = [
  { to: "/portfolio-wall", label: "منتخب آثار" },
  { to: "/series-index", label: "سری‌های روایی" },
  { to: "/darkroom", label: "دارک‌روم تعاملی" },
  { to: "/prints-wall", label: "نسخه‌های محدود" },
  { to: "/services-ledger", label: "خدمات آتلیه" },
  { to: "/booking-section", label: "رزرو و تماس" },
];

export default function SiteFooter() {
  const { byKind, channels } = useContactInfo();
  const emailChannel =
    (byKind.email && byKind.email[0]) || channels.find((c) => c.group === "email") || null;
  const email = emailChannel ? emailChannel.value : null;
  function shutterTop() {
    triggerShutter();
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 120);
  }

  return (
    <footer className="site-footer">
      <div className="atelier-container">
        <h2 className="footer-wordmark">MONOGRAPH ATELIER.</h2>

        <div className="footer-grid">
          <div>
            <div className="footer-col-title">ABOUT THE ATELIER</div>
            <p style={{ maxWidth: "44ch" }}>
              آتلیه مونوگراف، استودیوی عکاسی معماری و پرتره در تهران. تأسیس ۱۳۹۸.
              ما باور داریم هر فضا یک پرتره است و هر پرتره یک معماری از نور.
            </p>
          </div>
          <div>
            <div className="footer-col-title">NAVIGATE</div>
            {FOOTER_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <div className="footer-col-title">CONTACT</div>
            <a className="footer-ltr" href="tel:+982122447788">+98 21 2244 7788</a>
            {email ? (
              <a className="footer-ltr" href={`mailto:${email}`}>{email}</a>
            ) : null}
            <span className="footer-ltr">TEHRAN · 35.6892° N, 51.3890° E</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MONOGRAPH ATELIER — ALL FRAMES RESERVED</span>
          <span>HASSELBLAD · LEICA · PHASE ONE</span>
          <button type="button" className="shutter-top" onClick={shutterTop}>
            ↑ SHUTTER TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
