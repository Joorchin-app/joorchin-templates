import { RESTAURANT } from "@/data/restaurant";
import { RESTAURANT_FA } from "@/data/menu.fa";
import { getDict, type Locale } from "@/i18n/config";

/** Hand-drawn neighbourhood map — inline SVG, no tiles and no API key. */
export function MapArt({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const line1 = locale === "fa" ? RESTAURANT_FA.addressLine1 : RESTAURANT.address.line1;
  const line2 = locale === "fa" ? RESTAURANT_FA.addressFull : `${RESTAURANT.address.city}, ${RESTAURANT.address.state} ${RESTAURANT.address.zip}`;

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-clay/25 bg-[#e7d9c1] shadow-[0_40px_80px_-56px_rgba(53,38,29,0.9)]">
      <svg
        viewBox="0 0 640 480"
        className="block h-full w-full"
        role="img"
        aria-label={`${dict.common.brand} — ${RESTAURANT_FA.addressFull}`}
      >
        <defs>
          <pattern id="hatch" width="7" height="7" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#d9c6a6" strokeWidth="2" />
          </pattern>
          <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d8703f" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d8703f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="640" height="480" fill="#eee2cb" />
        <path
          d="M-20 470 C 60 400, 40 340, 120 300 S 200 210, 150 150 S 90 40, 160 -20 L 240 -20 C 170 40, 210 100, 250 160 S 240 260, 180 310 S 110 410, 90 500 Z"
          fill="#a9bfae"
          opacity="0.85"
        />
        <path
          d="M-20 470 C 60 400, 40 340, 120 300 S 200 210, 150 150 S 90 40, 160 -20"
          fill="none"
          stroke="#8ba58d"
          strokeWidth="2"
          opacity="0.7"
        />
        <g opacity="0.9">
          <rect x="470" y="40" width="140" height="105" rx="8" fill="#b8c6a2" />
          <rect x="470" y="40" width="140" height="105" rx="8" fill="url(#hatch)" opacity="0.35" />
          <text x="540" y="98" textAnchor="middle" fill="#5f6b4a" fontSize="11" fontWeight="700" style={{ fontFamily: "Karla, sans-serif" }}>
            ALBERTA PARK
          </text>
        </g>

        <g fill="#e2d2b4" stroke="#d3bd97" strokeWidth="1">
          {[
            [40, 40, 120, 90],
            [180, 40, 120, 90],
            [320, 40, 120, 90],
            [40, 155, 120, 90],
            [180, 155, 120, 90],
            [320, 155, 120, 90],
            [470, 175, 140, 80],
            [40, 270, 120, 90],
            [180, 270, 120, 90],
            [320, 270, 120, 90],
            [470, 285, 140, 80],
            [250, 385, 190, 70],
            [470, 390, 140, 60],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="6" />
          ))}
        </g>

        <g stroke="#f6efdf" strokeWidth="9" strokeLinecap="round">
          <line x1="0" y1="140" x2="640" y2="140" />
          <line x1="0" y1="255" x2="640" y2="255" />
          <line x1="0" y1="370" x2="640" y2="370" />
          <line x1="170" y1="0" x2="170" y2="480" />
          <line x1="310" y1="0" x2="310" y2="480" />
          <line x1="455" y1="0" x2="455" y2="480" />
        </g>

        <line x1="0" y1="197" x2="640" y2="197" stroke="#fbf6ea" strokeWidth="17" />
        <line x1="0" y1="197" x2="640" y2="197" stroke="#d8c39c" strokeWidth="1.5" strokeDasharray="10 12" opacity="0.8" />

        <g style={{ fontFamily: "Karla, sans-serif" }} fontWeight="700">
          <text x="86" y="190" fill="#8a5a3b" fontSize="12" letterSpacing="2">
            NE ALBERTA ST
          </text>
          <text x="470" y="250" fill="#9a7a58" fontSize="10">
            NE 15TH AVE
          </text>
          <text x="180" y="352" fill="#9a7a58" fontSize="10">
            NE 7TH AVE
          </text>
          <text x="322" y="120" fill="#9a7a58" fontSize="10">
            NE 10TH AVE
          </text>
        </g>

        <g>
          <rect x="352" y="168" width="26" height="18" rx="4" fill="#5f6b4a" />
          <text x="365" y="181" textAnchor="middle" fill="#f8f2e7" fontSize="10" fontWeight="700" style={{ fontFamily: "Karla, sans-serif" }}>
            17
          </text>
        </g>

        <g>
          <rect x="238" y="212" width="26" height="26" rx="4" fill="#f8f2e7" stroke="#8a5a3b" strokeWidth="1.5" />
          <text x="251" y="231" textAnchor="middle" fill="#8a5a3b" fontSize="14" fontWeight="700" style={{ fontFamily: "Karla, sans-serif" }}>
            P
          </text>
        </g>

        <g>
          <circle cx="300" cy="197" r="46" fill="url(#pinGlow)">
            <animate attributeName="r" values="30;52;30" dur="4s" repeatCount="indefinite" />
          </circle>
          <path
            d="M300 152c-17 0-30 13-30 29 0 21 30 48 30 48s30-27 30-48c0-16-13-29-30-29Z"
            fill="#c05a34"
            stroke="#f8f2e7"
            strokeWidth="3"
          />
          <circle cx="300" cy="181" r="10" fill="#f8f2e7" />
          <path
            d="M300 174.5c2.3 3.9 5.7 6.1 5.7 10.7a5.7 5.7 0 1 1-11.4 0c0-2.4 1.1-4 2.5-5.3.3 1.6 1.2 2.7 2.3 3 0-2.8-.2-5.2.9-8.4Z"
            fill="#c05a34"
          />
        </g>

        <g transform="translate(590,424)" style={{ fontFamily: "Karla, sans-serif" }}>
          <circle r="20" fill="#f8f2e7" stroke="#c05a34" strokeWidth="1.5" opacity="0.95" />
          <path d="M0 -13 L5 6 L0 2 L-5 6 Z" fill="#c05a34" />
          <text y="-24" textAnchor="middle" fill="#8a5a3b" fontSize="11" fontWeight="700">
            N
          </text>
        </g>

        <g transform="translate(40,440)" style={{ fontFamily: "Karla, sans-serif" }}>
          <line x1="0" y1="0" x2="80" y2="0" stroke="#8a5a3b" strokeWidth="2" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#8a5a3b" strokeWidth="2" />
          <line x1="80" y1="-5" x2="80" y2="5" stroke="#8a5a3b" strokeWidth="2" />
          <text x="40" y="-9" textAnchor="middle" fill="#8a5a3b" fontSize="10">
            400 ft
          </text>
        </g>
      </svg>

      <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-clay/25 bg-cream/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:inset-x-auto sm:start-5 sm:max-w-xs">
        <div>
          <p className="eyebrow text-[0.5rem] text-terracotta">{dict.visit.youAreHere}</p>
          <p className="mt-1 font-display text-[0.98rem] font-semibold leading-tight">{line1}</p>
          <p className="text-xs text-ink/60">{line2}</p>
        </div>
        <a
          href={RESTAURANT.directionsHref}
          target="_blank"
          rel="noreferrer noopener"
          className="rounded-full bg-espresso px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-terracotta"
        >
          {dict.common.directions}
        </a>
      </div>
    </div>
  );
}
