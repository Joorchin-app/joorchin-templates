import { Link } from "react-router-dom";
import { Instagram, MapPin, Phone } from "lucide-react";
import { DOT_BRAND, NAV_ITEMS } from "@/data/dotGym";
import DotLogo from "./DotLogo";

export function DotFooter() {
  return (
    <footer
      data-joorchin-site-footer="1"
      className="bg-dark-surface-container-low border-t border-dark-outline-variant py-10"
    >
      <div className="max-w-[1216px] mx-auto px-4 md:px-10 flex flex-col gap-7">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/" aria-label={DOT_BRAND.persianName}>
              <DotLogo showPersianDivider={false} size="sm" />
            </Link>
            <span className="hidden sm:inline-block h-5 w-px bg-dark-outline-variant" aria-hidden="true" />
            <span className="font-body text-[13px] text-dark-on-surface-variant">
              {DOT_BRAND.persianName} · {DOT_BRAND.city}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-body text-[13px] text-dark-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-dark-accent-text shrink-0" aria-hidden="true" />
              <span>{DOT_BRAND.city}، کمربندی</span>
            </span>
            <a
              href={DOT_BRAND.phoneHref}
              dir="ltr"
              className="inline-flex items-center gap-1.5 hover:text-dark-accent-text transition-colors duration-150 tabular-nums"
            >
              <Phone className="h-4 w-4 text-dark-orange-text shrink-0" aria-hidden="true" />
              <span>{DOT_BRAND.phoneDisplay}</span>
            </a>
            <a
              href={DOT_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-dark-accent-text transition-colors duration-150"
            >
              <Instagram className="h-4 w-4 text-dark-accent-text shrink-0" aria-hidden="true" />
              <span>اینستاگرام {DOT_BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>

        <nav
          aria-label="لینک‌های فوتر"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dark-outline-variant/60 pt-5"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-label text-[13px] font-medium text-dark-on-surface-variant hover:text-dark-accent-text transition-colors duration-150"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div
          data-joorchin-footer-utility="1"
          className="pt-4 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-4 font-body text-[13px] text-dark-on-surface-variant"
        >
          <span>© {DOT_BRAND.copyrightYear} {DOT_BRAND.persianShort} (DOT GYM)</span>
          <span className="font-label text-[12px] text-dark-on-surface-variant">
            {DOT_BRAND.hoursLabel} · سانس اختصاصی بانوان
          </span>
        </div>
      </div>
    </footer>
  );
}

export default DotFooter;
