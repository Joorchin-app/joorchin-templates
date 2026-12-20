import { Link } from "react-router-dom";
import { Instagram, MapPin, Phone } from "lucide-react";
import { DOT_BRAND } from "@/data/dotGym";
import DotLogo from "./DotLogo";

export function DotFooter() {
  return (
    <footer
      data-joorchin-site-footer="1"
      className="bg-surface-container-low border-t border-outline-variant py-10"
    >
      <div className="max-w-[1216px] mx-auto px-4 md:px-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Link to="/" aria-label={DOT_BRAND.persianName}>
              <DotLogo showPersianDivider={false} size="sm" />
            </Link>
            <span className="hidden sm:inline-block h-5 w-px bg-outline-variant" aria-hidden="true" />
            <span className="font-body text-[14px] text-on-surface-variant">
              باشگاه بدنسازی بانوان {DOT_BRAND.persianShort} · {DOT_BRAND.city}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-body text-[13px] text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>{DOT_BRAND.city}، کمربندی</span>
            </span>
            <a
              href={DOT_BRAND.phoneHref}
              dir="ltr"
              className="inline-flex items-center gap-1.5 hover:text-champagne transition-colors tabular-nums"
            >
              <Phone className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>{DOT_BRAND.phoneDisplay}</span>
            </a>
            <a
              href={DOT_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-champagne transition-colors"
            >
              <Instagram className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>اینستاگرام {DOT_BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div
          data-joorchin-footer-utility="1"
          className="pt-5 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4 font-body text-[13px] text-on-surface-variant"
        >
          <span>© {DOT_BRAND.copyrightYear} باشگاه بانوان دات (DOT GYM). تمامی حقوق محفوظ است.</span>
        </div>
      </div>
    </footer>
  );
}

export default DotFooter;
