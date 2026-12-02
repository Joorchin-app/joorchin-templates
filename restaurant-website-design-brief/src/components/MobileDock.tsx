"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { PhoneIcon } from "@/components/SiteHeader";
import { RESTAURANT } from "@/data/restaurant";
import { useI18n } from "@/i18n/I18nProvider";

/** Always-reachable contact + reservation bar on phones, in both languages. */
export function MobileDock() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const { t } = useI18n();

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
          <PhoneIcon className="h-4 w-4" />
          {t("nav.callUs")}
        </a>
        <Link href="/#reserve" className="btn-primary flex-[1.4] !py-3 text-[0.8rem]">
          {t("nav.reserve")}
        </Link>
      </div>
    </div>
  );
}
