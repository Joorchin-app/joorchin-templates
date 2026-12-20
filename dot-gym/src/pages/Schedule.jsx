import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Clock, LayoutGrid, List, RotateCcw } from "lucide-react";
import {
  COACHES,
  FULL_WEEKLY_DAYS,
  FULL_WEEKLY_SCHEDULE,
  PROGRAM_FILTERS,
  SCHEDULE_RULES,
  SHIFT_BANDS,
  toPersianDigits,
} from "@/data/dotGym";
import DotPageShell from "@/components/dot/DotPageShell";
import LiveCapacityMeter from "@/components/dot/LiveCapacityMeter";
import {
  HairlineDraw,
  SlotRollValue,
} from "@/components/dot/motion/pageMotions";
import {
  DG_EASE_OUT,
  DG_EASE_SNAP,
  DG_SPRING_SNAPPY,
  DG_VIEWPORT,
  DG_VIEWPORT_ROW,
  asymmetricDelay,
} from "@/components/dot/motion/motionTokens";

const CATEGORY_META = {
  strength: {
    border: "border-r-neon-yellow",
    dot: "bg-neon-yellow",
    label: "قدرتی",
    text: "text-dark-accent-text",
  },
  hiit: {
    border: "border-r-primary",
    dot: "bg-primary",
    label: "چربی‌سوزی",
    text: "text-dark-orange-text",
  },
  core: {
    border: "border-r-neon-lime",
    dot: "bg-neon-lime",
    label: "اصلاحی",
    text: "text-neon-lime",
  },
};

export default function Schedule() {
  const reduce = useReducedMotion();
  const [viewMode, setViewMode] = useState("matrix"); // "matrix" | "timeline"
  const [selectedDay, setSelectedDay] = useState("sat");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [coachFilter, setCoachFilter] = useState("all");
  const [shiftFilter, setShiftFilter] = useState("all");

  const hasFilters =
    categoryFilter !== "all" || coachFilter !== "all" || shiftFilter !== "all";

  const filteredSessions = useMemo(() => {
    return FULL_WEEKLY_SCHEDULE.filter((session) => {
      if (categoryFilter !== "all" && session.category !== categoryFilter) return false;
      if (coachFilter !== "all" && session.coachId !== coachFilter) return false;
      if (shiftFilter !== "all" && session.shift !== shiftFilter) return false;
      return true;
    });
  }, [categoryFilter, coachFilter, shiftFilter]);

  const totalOpenSpots = useMemo(
    () =>
      filteredSessions.reduce(
        (sum, s) => sum + Math.max(0, s.capacity - s.enrolled),
        0,
      ),
    [filteredSessions],
  );

  const dayTimelineSessions = useMemo(
    () => filteredSessions.filter((s) => s.day === selectedDay),
    [filteredSessions, selectedDay],
  );

  function resetFilters() {
    setCategoryFilter("all");
    setCoachFilter("all");
    setShiftFilter("all");
  }

  return (
    <DotPageShell>
      {({ openBooking }) => (
        <>
          {/* 1. COMPACT DISPATCH CONTROL HEADER */}
          <section className="bg-dark-surface border-b border-dark-outline-variant pt-10 pb-8 md:pt-14 md:pb-10">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-[11px] font-semibold text-dark-on-surface">
                      <span className="dg-beacon-dot text-neon-lime" aria-hidden="true">
                        <span className="dg-beacon-core" />
                      </span>
                      <span>برنامه زنده هفته · همه‌روزه ۸:۰۰ تا ۲۲:۰۰</span>
                    </span>
                    <span dir="ltr" className="font-latin text-[11px] font-bold tracking-[0.14em] text-dark-orange-text">
                      STUDIO TIMETABLE
                    </span>
                  </div>
                  <Motion.h1
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, ease: DG_EASE_SNAP }}
                    className="font-display text-[32px] md:text-[46px] font-extrabold leading-[1.18] text-dark-on-surface"
                  >
                    جدول زمانی <span className="text-dark-accent-text">سانس‌های باشگاه.</span>
                  </Motion.h1>
                </div>

                {/* Live Telemetry Readout */}
                <div className="flex flex-wrap items-center gap-6 md:gap-8 border-t lg:border-t-0 pt-5 lg:pt-0 border-dark-outline-variant">
                  <div>
                    <div className="font-stat text-[28px] font-extrabold leading-none text-dark-on-surface tabular-nums">
                      <SlotRollValue value={toPersianDigits(filteredSessions.length)} />
                    </div>
                    <div className="font-label text-[12px] text-dark-on-surface-variant mt-1">
                      سانس منطبق
                    </div>
                  </div>
                  <span className="h-9 w-px bg-dark-outline-variant" aria-hidden="true" />
                  <div>
                    <div className="font-stat text-[28px] font-extrabold leading-none text-dark-accent-text tabular-nums">
                      <SlotRollValue value={toPersianDigits(totalOpenSpots)} />
                    </div>
                    <div className="font-label text-[12px] text-dark-on-surface-variant mt-1">
                      جای خالی در هفته
                    </div>
                  </div>
                  <span className="h-9 w-px bg-dark-outline-variant hidden sm:inline-block" aria-hidden="true" />

                  {/* View Switcher with gliding pill */}
                  <div
                    role="group"
                    aria-label="حالت نمایش برنامه"
                    className="inline-flex rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("matrix")}
                      aria-pressed={viewMode === "matrix"}
                      className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-sm font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                        viewMode === "matrix"
                          ? "text-on-primary"
                          : "text-dark-on-surface-variant hover:text-dark-on-surface"
                      }`}
                    >
                      {viewMode === "matrix" ? (
                        <Motion.span
                          layoutId="schedule-view-switch"
                          transition={DG_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-sm bg-primary dg-neon-glow-btn"
                          aria-hidden="true"
                        />
                      ) : null}
                      <LayoutGrid className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                      <span className="relative z-10">ماتریس هفتگی</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("timeline")}
                      aria-pressed={viewMode === "timeline"}
                      className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-sm font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                        viewMode === "timeline"
                          ? "text-on-primary"
                          : "text-dark-on-surface-variant hover:text-dark-on-surface"
                      }`}
                    >
                      {viewMode === "timeline" ? (
                        <Motion.span
                          layoutId="schedule-view-switch"
                          transition={DG_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-sm bg-primary dg-neon-glow-btn"
                          aria-hidden="true"
                        />
                      ) : null}
                      <List className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                      <span className="relative z-10">تایم‌لاین روزانه</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. MULTI-FILTER TOOLBAR */}
          <section className="bg-dark-surface-container-low border-b border-dark-outline-variant sticky top-[68px] z-30">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {PROGRAM_FILTERS.map((f) => {
                  const active = categoryFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setCategoryFilter(f.id)}
                      className={`relative min-h-[36px] px-3.5 rounded-full font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-on-primary"
                          : "bg-dark-surface border border-dark-outline-variant text-dark-on-surface-variant hover:border-neon-amber/60 hover:text-dark-on-surface"
                      }`}
                    >
                      {active ? (
                        <Motion.span
                          layoutId="schedule-category-pill"
                          transition={DG_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-neon-yellow"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="relative z-10">{f.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="sr-only" htmlFor="schedule-coach-filter">
                  فیلتر مربی
                </label>
                <select
                  id="schedule-coach-filter"
                  value={coachFilter}
                  onChange={(e) => setCoachFilter(e.target.value)}
                  className="dg-dark-input min-h-[36px] px-3 rounded-md font-label text-[12px] font-semibold cursor-pointer"
                >
                  <option value="all">همه مربیان</option>
                  {COACHES.map((coach) => (
                    <option key={coach.id} value={coach.id}>
                      مربی {coach.name}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="schedule-shift-filter">
                  فیلتر نوبت
                </label>
                <select
                  id="schedule-shift-filter"
                  value={shiftFilter}
                  onChange={(e) => setShiftFilter(e.target.value)}
                  className="dg-dark-input min-h-[36px] px-3 rounded-md font-label text-[12px] font-semibold cursor-pointer"
                >
                  <option value="all">تمام ساعات</option>
                  {SHIFT_BANDS.map((band) => (
                    <option key={band.id} value={band.id}>
                      نوبت {band.label} ({band.range})
                    </option>
                  ))}
                </select>

                {hasFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-md font-label text-[12px] font-semibold text-dark-orange-text hover:text-dark-accent-text cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>پاک‌کردن فیلتر</span>
                  </button>
                ) : null}
              </div>
            </div>
          </section>

          {/* 3. LEGEND */}
          <section className="bg-dark-surface border-b border-dark-outline-variant/60">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-label text-dark-on-surface-variant">
              <span>راهنمای رنگ‌بندی:</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-neon-yellow" aria-hidden="true" />
                قدرتی و آمادگی جسمانی
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-primary" aria-hidden="true" />
                چربی‌سوزی (HIIT)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-neon-lime" aria-hidden="true" />
                تقویت کُر و اصلاحی
              </span>
            </div>
          </section>

          {/* 4. MAIN BOARD: MATRIX OR TIMELINE */}
          <section className="py-10 md:py-14 bg-dark-surface border-b border-dark-outline-variant min-h-[460px]">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
              <AnimatePresence mode="wait">
                {viewMode === "matrix" ? (
                  <Motion.div
                    key="matrix"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-x-auto pb-2"
                  >
                    <div className="min-w-[980px] border border-dark-outline-variant rounded-lg overflow-hidden bg-dark-surface-container-low/40">
                      {/* Matrix Header Row */}
                      <div className="grid grid-cols-8 border-b border-dark-outline-variant bg-dark-surface-container-low">
                        <div className="p-3.5 border-l border-dark-outline-variant flex items-center gap-2 font-label text-[12px] font-semibold text-dark-on-surface-variant">
                          <Clock className="h-3.5 w-3.5 text-dark-accent-text" aria-hidden="true" />
                          <span>بازه</span>
                        </div>
                        {FULL_WEEKLY_DAYS.map((day) => (
                          <div
                            key={day.id}
                            className="p-3.5 border-l last:border-l-0 border-dark-outline-variant text-center"
                          >
                            <div className="font-headline text-[14px] font-bold text-dark-on-surface">
                              {day.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Shift Band Rows */}
                      {SHIFT_BANDS.map((band, bandIdx) => {
                        if (shiftFilter !== "all" && shiftFilter !== band.id) return null;
                        return (
                          <div
                            key={band.id}
                            className="grid grid-cols-8 border-b last:border-b-0 border-dark-outline-variant"
                          >
                            <div className="p-3.5 border-l border-dark-outline-variant bg-dark-surface-container-low/60 flex flex-col justify-center gap-1">
                              <span className="font-headline text-[14px] font-bold text-dark-on-surface">
                                نوبت {band.label}
                              </span>
                              <span
                                dir="ltr"
                                className="font-stat text-[11px] font-semibold text-dark-on-surface-variant tabular-nums text-right"
                              >
                                {band.range}
                              </span>
                            </div>

                            {FULL_WEEKLY_DAYS.map((day, dayIdx) => {
                              const cellSessions = filteredSessions.filter(
                                (s) => s.day === day.id && s.shift === band.id,
                              );
                              return (
                                <div
                                  key={`${band.id}-${day.id}`}
                                  className="p-2 border-l last:border-l-0 border-dark-outline-variant min-h-[120px] flex flex-col gap-2"
                                >
                                  {cellSessions.length === 0 ? (
                                    <div className="flex-1 flex items-center justify-center text-[11px] font-label text-dark-outline">
                                      تمرین آزاد
                                    </div>
                                  ) : (
                                    cellSessions.map((session) => {
                                      const meta =
                                        CATEGORY_META[session.category] || CATEGORY_META.strength;
                                      const spotsLeft = Math.max(
                                        0,
                                        session.capacity - session.enrolled,
                                      );
                                      const urgent = spotsLeft <= 2;
                                      return (
                                        <Motion.button
                                          key={session.id}
                                          type="button"
                                          initial={
                                            reduce
                                              ? { opacity: 0 }
                                              : { opacity: 0, y: 8, scale: 0.96 }
                                          }
                                          animate={{ opacity: 1, y: 0, scale: 1 }}
                                          transition={{
                                            duration: reduce ? 0.14 : 0.3,
                                            delay: reduce
                                              ? 0
                                              : Math.min(0.32, bandIdx * 0.055 + dayIdx * 0.025),
                                            ease: DG_EASE_SNAP,
                                          }}
                                          onClick={() =>
                                            openBooking({
                                              eyebrow: `رزرو ${day.label}`,
                                              heading: session.title,
                                              requestType: "class_booking",
                                              programTitle: `${session.title} — مربی ${session.coach}`,
                                              dayName: day.label,
                                              timeSlot: session.time,
                                            })
                                          }
                                          className={`dg-lift-card text-right w-full rounded-sm border border-dark-outline-variant border-r-2 ${meta.border} bg-dark-surface p-2.5 hover:bg-dark-surface-container hover:border-neon-amber/65 transition-colors cursor-pointer flex flex-col gap-1.5`}
                                        >
                                          <div
                                            dir="ltr"
                                            className="font-stat text-[11px] font-bold text-dark-on-surface tabular-nums text-right"
                                          >
                                            {session.time}
                                          </div>
                                          <div className="font-headline text-[12px] font-bold text-dark-on-surface leading-[1.35]">
                                            {session.title}
                                          </div>
                                          <div className="flex items-center justify-between gap-1 pt-1 border-t border-dark-outline-variant/60 text-[10px] font-label text-dark-on-surface-variant">
                                            <span className="truncate">{session.coach.split(" ")[0]}</span>
                                            <span
                                              className={`inline-flex items-center gap-1 tabular-nums font-semibold shrink-0 ${
                                                urgent ? "text-dark-orange-text" : "text-neon-lime"
                                              }`}
                                            >
                                              {urgent ? (
                                                <span
                                                  className="dg-live-marker h-1.5 w-1.5 rounded-full bg-neon-amber"
                                                  aria-hidden="true"
                                                />
                                              ) : null}
                                              {toPersianDigits(spotsLeft)} خالی
                                            </span>
                                          </div>
                                        </Motion.button>
                                      );
                                    })
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                    <p className="mt-3 font-body text-[12px] text-dark-on-surface-variant">
                      روی هر سانس کلیک کنید تا پنجره رزرو آن ساعت باز شود. در موبایل، جدول به‌صورت افقی قابل پیمایش است.
                    </p>
                  </Motion.div>
                ) : (
                  <Motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Day Strip */}
                    <div
                      role="tablist"
                      aria-label="انتخاب روز"
                      className="flex flex-wrap items-center gap-2 mb-8 pb-5 border-b border-dark-outline-variant"
                    >
                      {FULL_WEEKLY_DAYS.map((day) => {
                        const selected = selectedDay === day.id;
                        const count = filteredSessions.filter((s) => s.day === day.id).length;
                        return (
                          <button
                            key={day.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setSelectedDay(day.id)}
                            className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-md border font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                              selected
                                ? "bg-primary text-on-primary border-primary"
                                : "bg-dark-surface-container-low border-dark-outline-variant text-dark-on-surface-variant hover:border-neon-amber/60 hover:text-dark-on-surface"
                            }`}
                          >
                            <span>{day.label}</span>
                            <span
                              className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded-full ${
                                selected
                                  ? "bg-on-primary/15 text-on-primary"
                                  : "bg-dark-surface-container text-dark-on-surface-variant"
                              }`}
                            >
                              {toPersianDigits(count)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {dayTimelineSessions.length === 0 ? (
                      <div className="py-16 text-center border border-dashed border-dark-outline-variant rounded-lg">
                        <CalendarDays className="h-8 w-8 text-dark-outline mx-auto mb-3" aria-hidden="true" />
                        <p className="font-headline text-[18px] font-bold text-dark-on-surface">
                          در این فیلتر سانسی برای این روز ثبت نشده است
                        </p>
                        <p className="mt-1 font-body text-[14px] text-dark-on-surface-variant">
                          فیلترها را پاک کنید یا سالن برای تمرین آزاد در تمام ساعات باز است.
                        </p>
                      </div>
                    ) : (
                      <div className="relative pr-6 md:pr-8 flex flex-col gap-6">
                        {/* Self-drawing vertical timeline spine */}
                        <Motion.span
                          aria-hidden="true"
                          style={{ transformOrigin: "top center" }}
                          initial={reduce ? { scaleY: 1 } : { scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={DG_VIEWPORT_ROW}
                          transition={{ duration: reduce ? 0 : 1.15, ease: DG_EASE_SNAP }}
                          className="absolute top-2 bottom-2 right-0 w-[2px] bg-gradient-to-b from-neon-yellow via-primary to-dark-outline-variant rounded-full"
                        />

                        {dayTimelineSessions.map((session, idx) => {
                          const meta =
                            CATEGORY_META[session.category] || CATEGORY_META.strength;
                          const spotsLeft = Math.max(0, session.capacity - session.enrolled);
                          const statusTone = spotsLeft <= 2 ? "amber" : session.category === "core" ? "lime" : "yellow";
                          const barStyle = session.category === "hiit" ? "primary" : session.category === "core" ? "lime" : "neon";
                          const statusLabel =
                            spotsLeft <= 2
                              ? `${toPersianDigits(spotsLeft)} نفر مانده`
                              : `${toPersianDigits(session.enrolled)} از ${toPersianDigits(session.capacity)}`;
                          const activeDay =
                            FULL_WEEKLY_DAYS.find((d) => d.id === selectedDay)?.label || "شنبه";
                          const rowDelay = asymmetricDelay(idx, 0.14);

                          return (
                            <Motion.article
                              key={session.id}
                              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 30 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={DG_VIEWPORT_ROW}
                              transition={{
                                duration: reduce ? 0.2 : 0.72,
                                delay: reduce ? 0 : rowDelay,
                                ease: DG_EASE_SNAP,
                              }}
                              className="dg-meter-row relative bg-dark-surface-container-low border border-dark-outline-variant hover:border-neon-amber/50 rounded-lg p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
                            >
                              <Motion.span
                                initial={reduce ? { scale: 1 } : { scale: 0.4, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={DG_VIEWPORT_ROW}
                                transition={{ ...DG_SPRING_SNAPPY, delay: reduce ? 0 : rowDelay + 0.18 }}
                                className={`absolute -right-[31px] md:-right-[39px] top-7 h-3 w-3 rounded-full ${meta.dot} ring-4 ring-dark-surface`}
                                aria-hidden="true"
                              />
                              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-8">
                                <div className="min-w-[130px]">
                                  <div
                                    dir="ltr"
                                    className="font-stat text-[20px] font-extrabold text-dark-on-surface tabular-nums text-right"
                                  >
                                    {session.time}
                                  </div>
                                  <span className={`font-label text-[11px] font-semibold ${meta.text}`}>
                                    {meta.label}
                                  </span>
                                </div>

                                <div>
                                  <Link
                                    to={`/program/${session.programSlug}`}
                                    className="font-headline text-[19px] font-bold text-dark-on-surface hover:text-dark-accent-text transition-colors"
                                  >
                                    {session.title}
                                  </Link>
                                  <div className="mt-1 font-body text-[13px] text-dark-on-surface-variant">
                                    مربی {session.coach} · {session.hall}
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6 flex-1 md:max-w-[440px] justify-end">
                                <div className="flex-1 min-w-[200px]">
                                  <LiveCapacityMeter
                                    enrolled={session.enrolled}
                                    capacity={session.capacity}
                                    statusLabel={statusLabel}
                                    statusTone={statusTone}
                                    barStyle={barStyle}
                                    compact
                                    delay={rowDelay + 0.12}
                                  />
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    openBooking({
                                      eyebrow: `رزرو ${activeDay}`,
                                      heading: session.title,
                                      requestType: "class_booking",
                                      programTitle: `${session.title} — مربی ${session.coach}`,
                                      dayName: activeDay,
                                      timeSlot: session.time,
                                    })
                                  }
                                  className="dg-row-cta dg-sheen-btn inline-flex items-center justify-center min-h-[44px] px-5 rounded-md bg-primary text-on-primary font-label text-[13px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.97] cursor-pointer shrink-0"
                                >
                                  رزرو این سانس
                                </button>
                              </div>
                            </Motion.article>
                          );
                        })}
                      </div>
                    )}
                  </Motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* 5. COACHES ROSTER (merged from Home & wired to live schedule filter) */}
          <section
            id="coaches"
            className="py-14 md:py-18 bg-dark-surface-container-low border-b border-dark-outline-variant scroll-mt-[68px]"
          >
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                    <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                      تیم مربیان
                    </span>
                  </div>
                  <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.28] font-bold text-dark-on-surface">
                    همراهان <span className="text-dark-accent-text">مسیر شما.</span>
                  </h2>
                </div>
                <p className="font-body text-[13px] md:text-[14px] text-dark-on-surface-variant max-w-md">
                  روی دکمه «نمایش سانس‌ها» کنار نام هر مربی بزنید تا جدول بالا فوراً برای سانس‌های او فیلتر شود.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {COACHES.map((coach, idx) => {
                  const isFiltered = coachFilter === coach.id;
                  const coachSessionsCount = FULL_WEEKLY_SCHEDULE.filter(
                    (s) => s.coachId === coach.id,
                  ).length;
                  const monogramColor =
                    coach.tone === "yellow"
                      ? "text-dark-accent-text"
                      : "text-dark-orange-text";
                  const sideAccent =
                    coach.tone === "yellow"
                      ? "border-r-neon-yellow"
                      : "border-r-primary";

                  return (
                    <Motion.article
                      key={coach.id}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 + (idx === 1 ? 18 : 0) }}
                      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      viewport={DG_VIEWPORT}
                      transition={{
                        duration: reduce ? 0.22 : 0.78,
                        delay: reduce ? 0 : asymmetricDelay(idx, 0.14),
                        ease: DG_EASE_SNAP,
                      }}
                      className={`dg-lift-card group bg-dark-surface border border-r-2 ${sideAccent} rounded-lg p-6 flex flex-col justify-between gap-6 transition-colors duration-150 ${
                        isFiltered
                          ? "border-neon-yellow dg-neon-frame"
                          : "border-dark-outline-variant hover:border-neon-amber/60"
                      }`}
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center justify-center w-12 h-12 rounded-md bg-dark-surface-container-high border border-neon-amber/40 font-headline text-[20px] font-bold transition-transform duration-250 group-hover:scale-105 group-hover:-rotate-3 ${monogramColor}`}
                          >
                            {coach.initials}
                          </span>
                          <div className="text-left">
                            <div className="font-label text-[12px] font-semibold text-dark-on-surface">
                              {coach.shift}
                            </div>
                            <div className="font-stat text-[11px] font-bold text-dark-on-surface-variant tabular-nums">
                              {toPersianDigits(coachSessionsCount)} سانس هفتگی
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-headline text-[20px] font-bold text-dark-on-surface">
                            {coach.name}
                          </h3>
                          <p className="font-body text-[13px] md:text-[14px] leading-[1.7] text-dark-on-surface-variant mt-2 text-pretty">
                            {coach.bio}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 pt-4 border-t border-dark-outline-variant">
                        <div className="flex flex-wrap gap-2">
                          {coach.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full bg-dark-surface-container text-dark-on-surface-variant font-label text-[12px] font-semibold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setCoachFilter(isFiltered ? "all" : coach.id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className={`dg-sheen-btn w-full min-h-[42px] px-4 rounded-md font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                            isFiltered
                              ? "bg-neon-yellow text-on-primary"
                              : "bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface hover:border-neon-amber"
                          }`}
                        >
                          {isFiltered ? "نمایش همه مربیان" : `نمایش سانس‌های ${coach.name.split(" ")[0]}`}
                        </button>
                      </div>
                    </Motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. STUDIO RULES STRIP */}
          <section className="py-12 md:py-16 bg-dark-surface">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
                {SCHEDULE_RULES.map((rule, idx) => (
                  <Motion.div
                    key={rule.code}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={DG_VIEWPORT}
                    transition={{
                      duration: reduce ? 0.2 : 0.68,
                      delay: reduce ? 0 : asymmetricDelay(idx, 0.11),
                      ease: DG_EASE_OUT,
                    }}
                    className="pt-5 relative"
                  >
                    <HairlineDraw
                      className="h-px bg-dark-outline-variant absolute top-0 right-0 left-0"
                    />
                    <span
                      dir="ltr"
                      className="font-stat text-[13px] font-bold tracking-[0.14em] text-dark-accent-text"
                    >
                      RULE {rule.code}
                    </span>
                    <h2 className="mt-2 font-headline text-[18px] font-bold text-dark-on-surface">
                      {rule.title}
                    </h2>
                    <p className="mt-2 font-body text-[14px] leading-[1.75] text-dark-on-surface-variant">
                      {rule.text}
                    </p>
                  </Motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </DotPageShell>
  );
}
