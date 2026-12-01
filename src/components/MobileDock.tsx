"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { RESTAURANT } from "@/data/restaurant";
import { getDict, type Locale } from "@/i18n/config";

/** Always-reachable contact + reservation bar on phones. */
export function MobileDock({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = document.getElementById("reserve");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-bark/40 bg-espresso/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md transition-transform duration-300 md:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center gap-2">
        <a
          href={RESTAURANT.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-cream/25 py-3 text-[0.8rem] font-bold text-cream transition-colors active:bg-cream/10"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
          {dict.common.callUs}
        </a>
        <Link href={`/${locale}#reserve`} className="btn-primary flex-[1.5] !py-3 text-[0.8rem]">
          {dict.common.reserveTable}
        </Link>
      </div>
    </div>
  );
}
