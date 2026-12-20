import { useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { toPersianDigits } from "@/data/dotGym";
import { DG_VIEWPORT_ROW } from "./motion/motionTokens";

const EASE_OUT = [0.23, 1, 0.32, 1];

/**
 * Interactive, GPU-composited capacity meter & live status beacon pill.
 * Uses scaleX (origin-right for RTL) and waits until scrolled into view
 * (or animates on mount when switched via a tab/filter).
 */
export function LiveCapacityMeter({
  enrolled,
  capacity,
  statusLabel,
  statusTone = "yellow", // "lime" | "amber" | "yellow"
  barStyle = "neon", // "primary" | "neon" | "lime"
  delay = 0,
  compact = false,
  className = "",
  playMode = "scroll", // "scroll" | "mount"
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const safeCap = Math.max(1, capacity || 1);
  const safeEnrolled = Math.max(0, Math.min(safeCap, enrolled || 0));
  const ratio = Math.min(1, Math.max(0.06, safeEnrolled / safeCap));
  const percent = Math.round((safeEnrolled / safeCap) * 100);
  const spotsLeft = Math.max(0, safeCap - safeEnrolled);
  const isUrgent = statusTone === "amber" || spotsLeft <= 2;

  const fillVariantClass =
    barStyle === "primary"
      ? "dg-meter-fill-primary"
      : barStyle === "lime"
        ? "dg-meter-fill-lime"
        : "dg-meter-fill-yellow";

  const dotColorClass =
    statusTone === "lime"
      ? "text-neon-lime"
      : statusTone === "amber"
        ? "text-neon-amber"
        : "text-neon-yellow";

  const tooltipText =
    spotsLeft === 0
      ? "تکمیل شده"
      : `${toPersianDigits(percent)}٪ پر · ${toPersianDigits(spotsLeft)} جای خالی`;

  const fillTarget = { scaleX: ratio, opacity: 1 };
  const fillInitial = reduce
    ? { scaleX: ratio, opacity: 1 }
    : { scaleX: 0.04, opacity: 0.55 };

  const pillTarget = reduce ? { opacity: 1 } : { opacity: 1, scale: 1 };
  const pillInitial = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88 };

  const fillMotionProps =
    playMode === "mount"
      ? { initial: fillInitial, animate: fillTarget }
      : { initial: fillInitial, whileInView: fillTarget, viewport: DG_VIEWPORT_ROW };

  const pillMotionProps =
    playMode === "mount"
      ? { initial: pillInitial, animate: pillTarget }
      : { initial: pillInitial, whileInView: pillTarget, viewport: DG_VIEWPORT_ROW };

  return (
    <div
      className={`relative flex items-center ${compact ? "gap-3" : "gap-4"} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Tachometer Track + GPU scaleX Fill */}
      <div className="relative flex-1 min-w-[84px]">
        <div
          className="dg-meter-track"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`ظرفیت کلاس: ${toPersianDigits(safeEnrolled)} از ${toPersianDigits(safeCap)}`}
        >
          <Motion.div
            className={`dg-meter-fill ${fillVariantClass}`}
            {...fillMotionProps}
            transition={
              reduce
                ? { duration: 0.15 }
                : {
                    scaleX: {
                      duration: 1.15,
                      delay,
                      ease: [0.16, 1, 0.3, 1],
                    },
                    opacity: {
                      duration: 0.42,
                      delay,
                      ease: EASE_OUT,
                    },
                  }
            }
          >
            <span className="dg-meter-sheen" aria-hidden="true" />
            <span className="dg-meter-spark" aria-hidden="true" />
          </Motion.div>
        </div>

        {/* Live Hover Readout Tooltip */}
        <AnimatePresence>
          {hovered ? (
            <Motion.span
              aria-hidden="true"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 3, scale: 0.96 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="hidden sm:inline-flex pointer-events-none absolute -top-8 right-1/2 translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-md bg-dark-surface border border-neon-amber/55 text-[11px] font-label font-semibold text-dark-accent-text tabular-nums z-20"
            >
              {tooltipText}
            </Motion.span>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Status Pill with Live Sonar Beacon */}
      <Motion.span
        role="status"
        {...pillMotionProps}
        transition={
          reduce
            ? { duration: 0.15 }
            : {
                duration: 0.52,
                delay: delay + 0.32,
                ease: [0.23, 1, 0.32, 1],
              }
        }
        className={`dg-meter-pill inline-flex items-center gap-2 min-h-[28px] px-3 py-1 rounded-full bg-dark-surface-container-high text-dark-on-surface border shrink-0 ${
          isUrgent ? "border-neon-amber/45" : "border-dark-outline-variant"
        }`}
      >
        <span
          className={`dg-beacon-dot ${dotColorClass} ${isUrgent ? "dg-beacon-urgent" : ""}`}
          aria-hidden="true"
        >
          <span className="dg-beacon-core" />
        </span>
        <span className="font-label text-[12px] font-semibold tabular-nums whitespace-nowrap">
          {statusLabel}
        </span>
      </Motion.span>
    </div>
  );
}

export default LiveCapacityMeter;
