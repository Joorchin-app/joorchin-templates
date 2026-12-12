import { motion as Motion } from "framer-motion";
import { ATELIER_EASE, ATELIER_VIEWPORT } from "./atelierMotion";

export default function ManifestoPause() {
  return (
    <Motion.section
      className="manifesto"
      aria-label="بیانیه آتلیه"
      initial="hidden"
      whileInView="visible"
      viewport={ATELIER_VIEWPORT}
    >
      <Motion.span
        className="manifesto-index"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ATELIER_EASE } },
        }}
      >
        MANIFESTO — ۰۰۱
      </Motion.span>
      <Motion.p
        className="manifesto-quote"
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, delay: 0.08, ease: ATELIER_EASE },
          },
        }}
      >
        ما لحظه‌هایی را ثبت می‌کنیم که <strong>نور</strong> به <strong>سکوت</strong> بدل می‌شود؛
        قاب‌هایی برای ماندن، نه برای عبور.
      </Motion.p>
      <Motion.p
        className="manifesto-sub"
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, delay: 0.16, ease: ATELIER_EASE },
          },
        }}
      >
        “Photography is the geometry of silence, held still.”
      </Motion.p>
      <Motion.div
        className="manifesto-rule"
        aria-hidden="true"
        style={{ transformOrigin: "center" }}
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: {
            scaleX: 1,
            opacity: 1,
            transition: { duration: 0.75, delay: 0.22, ease: ATELIER_EASE },
          },
        }}
      />
      <Motion.span
        className="manifesto-index-end"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.5, delay: 0.3, ease: ATELIER_EASE } },
        }}
      >
        TEHRAN · EST. 1398
      </Motion.span>
    </Motion.section>
  );
}
