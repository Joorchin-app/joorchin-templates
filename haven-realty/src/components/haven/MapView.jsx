import { Link } from "react-router-dom";
import { MAP_BOUNDS, mapXY, locById } from "@/data/properties";
import { image } from "@/lib/images";
import { fmtShortPrice, fmtPrice, fmtNum } from "@/lib/format";
import { useLang, fieldText } from "@/lib/haven-i18n";
import { useFavorites } from "./HeartButton";

/** Hand-drawn SVG map of Greater Miami (no external tiles) with price pins. */
export default function MapView({ list }) {
  const { locale, t } = useLang();
  const favs = useFavorites();
  const lang = locale === "fa" ? "fa" : "en";
  const b = MAP_BOUNDS;
  return (
    <div className="map-wrap" dir="ltr">
      <div className="miami-map">
        <svg className="map-svg" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#DCEBF5" /><stop offset="1" stopColor="#C5DDEE" />
            </linearGradient>
            <linearGradient id="ocean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#D2E6F3" /><stop offset="1" stopColor="#B8D5EA" />
            </linearGradient>
          </defs>
          <rect width="1000" height="640" fill="url(#water)" />
          <path d="M548 0 L1000 0 L1000 640 L760 640 C 700 560 640 480 560 400 C 520 350 500 300 490 250 C 480 200 500 120 548 0 Z" fill="url(#ocean)" opacity="0.55" />
          <g stroke="#FFFFFF" strokeWidth="0.5" opacity="0.35">
            <path d="M100 0V640M200 0V640M300 0V640M400 0V640M500 0V640M600 0V640M700 0V640M800 0V640M900 0V640" />
            <path d="M0 107H1000M0 213H1000M0 320H1000M0 427H1000M0 533H1000" />
          </g>
          <path d="M0 0 H348 C 352 55 356 110 348 165 C 340 225 318 268 308 310 C 300 350 296 388 300 420 C 290 448 268 462 236 468 C 196 476 150 480 128 494 C 112 516 106 556 102 640 L 0 640 Z" fill="#F7F5EF" stroke="#BCD1E1" strokeWidth="1.5" />
          <path d="M520 0 C 508 30 488 66 470 110 C 456 152 450 196 452 232 C 456 268 472 296 502 328 C 546 374 594 428 638 486 C 668 530 696 584 714 640 L 1000 640 C 1000 540 999 460 997 420 C 993 388 996 372 1000 348 C 960 340 920 336 878 314 C 800 276 700 214 620 168 C 590 148 566 122 556 88 C 548 56 544 26 546 0 Z" fill="#F7F5EF" stroke="#BCD1E1" strokeWidth="1.5" />
          <path d="M556 88 C 566 122 590 148 620 168 C 700 214 800 276 878 314 C 920 336 960 340 1000 348" fill="none" stroke="#E9DCBC" strokeWidth="6" opacity="0.8" transform="translate(6,0)" />
          <path d="M455 78 L 585 46" stroke="#C9DFEF" strokeWidth="14" strokeLinecap="round" fill="none" />
          <g fill="#F7F5EF" stroke="#BCD1E1" strokeWidth="1.2">
            <ellipse cx="322" cy="318" rx="16" ry="7" transform="rotate(-4 322 318)" />
            <ellipse cx="366" cy="312" rx="18" ry="7.5" transform="rotate(-5 366 312)" />
            <ellipse cx="412" cy="305" rx="19" ry="7.5" transform="rotate(-6 412 305)" />
            <ellipse cx="458" cy="297" rx="19" ry="7.5" transform="rotate(-7 458 297)" />
            <ellipse cx="503" cy="288" rx="18" ry="7" transform="rotate(-8 503 288)" />
          </g>
          <g stroke="#D8CBB0" strokeWidth="2.4" fill="none" opacity="0.9">
            <path d="M300 322 L 322 318 L 366 312 L 412 305 L 458 297 L 503 288 L 540 280" />
            <path d="M420 430 L 452 398 L 470 360" />
          </g>
          <ellipse cx="336" cy="403" rx="14" ry="10" fill="#F7F5EF" stroke="#BCD1E1" strokeWidth="1.2" />
          <ellipse cx="452" cy="398" rx="21" ry="13" fill="#F7F5EF" stroke="#BCD1E1" strokeWidth="1.2" />
          <ellipse cx="424" cy="432" rx="34" ry="13" transform="rotate(8 424 432)" fill="#F7F5EF" stroke="#BCD1E1" strokeWidth="1.2" />
          <path d="M368 502 C 410 508 460 520 508 542 C 548 562 580 580 596 602 C 602 616 596 628 580 632 C 544 640 496 636 448 620 C 412 606 382 588 366 566 C 354 544 356 516 368 502 Z" fill="#F7F5EF" stroke="#BCD1E1" strokeWidth="1.5" />
          <g fill="#DFEBDD" stroke="#CBDCC8" strokeWidth="1">
            <ellipse cx="132" cy="520" rx="22" ry="12" transform="rotate(18 132 520)" />
            <ellipse cx="544" cy="592" rx="26" ry="14" transform="rotate(28 544 592)" />
            <ellipse cx="240" cy="180" rx="16" ry="9" transform="rotate(12 240 180)" />
          </g>
          <g stroke="#A9CBDF" strokeWidth="1.6" fill="none" opacity="0.6" strokeLinecap="round">
            <path d="M830 470 q 12 -7 24 0 q 12 7 24 0" />
            <path d="M790 530 q 12 -7 24 0 q 12 7 24 0" />
            <path d="M880 560 q 12 -7 24 0 q 12 7 24 0" />
            <path d="M900 420 q 12 -7 24 0 q 12 7 24 0" />
          </g>
          <g fontFamily="Georgia, serif" fill="#8FA9BE" fontSize="15" letterSpacing="3" fontStyle="italic">
            <text x="392" y="220" transform="rotate(-24 392 220)">Biscayne Bay</text>
            <text x="800" y="500">Atlantic Ocean</text>
          </g>
          <g fontFamily="Outfit, Arial, sans-serif" fill="#9AA9B5" fontSize="11" letterSpacing="2.5" fontWeight="600">
            <text x="196" y="150">MIAMI SHORES</text>
            <text x="228" y="404">BRICKELL</text>
            <text x="128" y="452">CORAL GABLES</text>
            <text x="146" y="560">COCONUT GROVE</text>
            <text x="748" y="268" transform="rotate(14 748 268)">MIAMI BEACH</text>
            <text x="560" y="66">BAL HARBOUR</text>
            <text x="404" y="600">KEY BISCAYNE</text>
            <text x="392" y="346" fontSize="9">VENETIAN IS.</text>
          </g>
          <g transform="translate(936,52)">
            <circle r="24" fill="#FFFFFF" opacity="0.85" stroke="#BCD1E1" />
            <path d="M0 -14 L5 8 L0 4 L-5 8 Z" fill="#C19A5B" />
            <text x="0" y="-27" textAnchor="middle" fontFamily="Outfit, Arial" fontSize="11" fill="#102A43" fontWeight="600">N</text>
          </g>
        </svg>
        <div className="map-legend" dir={locale === "fa" ? "rtl" : "ltr"}>{t("listings.pinCta")}</div>
        {list.map((p) => {
          const { x, y } = mapXY(p.lat, p.lng);
          const px = Math.min(Math.max((x / b.W) * 100, 3), 95);
          const py = Math.min(Math.max((y / b.H) * 100, 5), 93);
          let cls = "pin-pop";
          if (py < 32) cls += " below";
          if (px > 84) cls += " right";
          if (px < 16) cls += " left";
          const loc = locById(p.locationId);
          return (
            <div key={p.id} className="pin-unit" style={{ left: `${px}%`, top: `${py}%` }}>
              <Link to={`/property/${p.id}`} className={`map-pin ${favs.includes(p.id) ? "saved" : ""}`} aria-label={p[lang].name}>
                <bdi>{fmtShortPrice(p.price, locale)}</bdi>
              </Link>
              <div className={cls}>
                <img src={image(p.images[0])} alt="" />
                <div className="pin-pop-body">
                  <b>{p[lang].name}</b>
                  <small>{p.address} · {fieldText(loc, locale)}</small>
                  <span className="pp-price">
                    <bdi>{fmtPrice(p.price, locale)}</bdi> · {p.beds} {t("common.beds")} · {p.baths} {t("common.baths")}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
