/**
 * اسپلش ورود — یک بار در هر نشست: آیکن برند با موج، لوگوتایپ و شعار.
 * کوتاه (کمتر از ۱٫۵ ثانیه)، با کلیک رد می‌شود و در «کاهش حرکت» نمایش داده نمی‌شود.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BRAND } from "@/lib/brand";
import { AppIcon, Wordmark } from "./Logo.jsx";

const KEY = "chekovara-splash-v1";

function shouldShow() {
  try {
    return typeof window !== "undefined" && !window.sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export function SplashScreen() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduce && shouldShow());

  useEffect(() => {
    if (!visible) return undefined;
    try {
      window.sessionStorage.setItem(KEY, "1");
    } catch {
      /* حالت خصوصی — مهم نیست */
    }
    const timer = window.setTimeout(() => setVisible(false), 1350);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="splash"
          role="presentation"
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[90] grid place-items-center bg-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }}
        >
          <div className="cv-dots absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative flex flex-col items-center">
            <div className="relative grid place-items-center">
              {[0, 1].map((ring) => (
                <motion.span
                  key={ring}
                  aria-hidden="true"
                  className="absolute size-24 rounded-[2rem] border-2 border-brand-500/40"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 2.1, opacity: [0, 0.7, 0] }}
                  transition={{ duration: 1.3, delay: 0.15 + ring * 0.25, ease: "easeOut" }}
                />
              ))}
              <motion.div
                initial={{ scale: 0.4, rotate: -12, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <AppIcon className="size-24" />
              </motion.div>
            </div>
            <motion.div
              className="mt-7"
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Wordmark className="h-12" />
            </motion.div>
            <motion.p
              className="mt-3 text-sm font-bold text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.4 }}
            >
              {BRAND.tagline}
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default SplashScreen;
