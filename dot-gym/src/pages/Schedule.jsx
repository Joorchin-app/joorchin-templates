import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  LayoutGrid,
  List,
  Moon,
  RotateCcw,
  Sun,
  Sunset,
} from "lucide-react";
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
    bar: "bg-neon-yellow",
    border: "border-r-neon-yellow",
    dot: "bg-neon-yellow",
    label: "قدرتی",
    text: "text-dark-accent-text",
    meterStyle: "neon",
  },
  hiit: {
    bar: "bg-primary",
    border: "border-r-primary",
    dot: "bg-primary",
    label: "چربی‌سوزی",
    text: "text-dark-orange-text",
    meterStyle: "primary",
  },
  core: {
    bar: "bg-neon-lime",
    border: "border-r-neon-lime",
    dot: "bg-neon-lime",
    label: "اصلاحی و کُر",
    text: "text-neon-lime",
    meterStyle: "lime",
  },
};

const SHIFT_ICONS = {
  morning: Sun,
  afternoon: Sunset,
  evening: Moon,
};

export default function Schedule() {
  const reduce = useReducedMotion();
  const [viewMode, setViewMode] = useState("agenda"); // "agenda" | "timeline"
  const [selectedDay, setSelectedDay] = useState("sat");
  const [agendaSwitched, setAgendaSwitched] = useState(false);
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
    <DotPageShell
      title="برنامه هفتگی سانس‌ها | باشگاه بدنسازی دات"
      description="مشاهده برنامه هفتگی سانس‌های صبح، عصر و شب باشگاه بدنسازی دات با فیلتر رشته و مربی."
    >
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
                      onClick={() => {
                        setAgendaSwitched(true);
                        setViewMode("agenda");
                      }}
                      aria-pressed={viewMode === "agenda"}
                      className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-sm font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                        viewMode === "agenda"
                          ? "text-on-primary"
                          : "text-dark-on-surface-variant hover:text-dark-on-surface"
                      }`}
                    >
                      {viewMode === "agenda" ? (
                        <Motion.span
                          layoutId="schedule-view-switch"
                          transition={DG_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-sm bg-primary dg-neon-glow-btn"
                          aria-hidden="true"
                        />
                      ) : null}
                      <LayoutGrid className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                      <span className="relative z-10">برنامه شیفتی</span>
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
                      <span className="relative z-10">تایم‌لاین خطی</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. CALM, COMPACT FILTER BAR (matching dot_gym (2)) */}
          <section className="bg-dark-surface-container-low/95 backdrop-blur-md border-b border-dark-outline-variant sticky top-[68px] z-30">
            <div className="max-w-[1160px] mx-auto px-4 md:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="فیلتر رشته"
                className="inline-flex flex-wrap items-center gap-1 bg-dark-surface p-1 rounded-lg border border-dark-outline-variant"
              >
                {PROGRAM_FILTERS.map((f) => {
                  const active = categoryFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setAgendaSwitched(true);
                        setCategoryFilter(f.id);
                      }}
                      className={`relative min-h-[38px] px-4 rounded-md font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-on-primary"
                          : "text-dark-on-surface-variant hover:text-dark-on-surface"
                      }`}
                    >
                      {active ? (
                        <Motion.span
                          layoutId="schedule-category-pill"
                          transition={DG_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-md bg-neon-yellow"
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
                  onChange={(e) => {
                    setAgendaSwitched(true);
                    setCoachFilter(e.target.value);
                  }}
                  className="dg-dark-input min-h-[42px] px-3.5 rounded-lg font-label text-[12px] font-semibold cursor-pointer"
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
                  onChange={(e) => {
                    setAgendaSwitched(true);
                    setShiftFilter(e.target.value);
                  }}
                  className="dg-dark-input min-h-[42px] px-3.5 rounded-lg font-label text-[12px] font-semibold cursor-pointer"
                >
                  <option value="all">تمام نوبت‌ها</option>
                  {SHIFT_BANDS.map((band) => (
                    <option key={band.id} value={band.id}>
                      نوبت {band.label} ({band.range})
                    </option>
                  ))}
                </select>

                {hasFilters ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAgendaSwitched(true);
                      resetFilters();
                    }}
                    className="inline-flex items-center gap-1 min-h-[42px] px-3 rounded-lg font-label text-[12px] font-semibold text-dark-orange-text hover:text-dark-accent-text transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>پاک‌کردن فیلتر</span>
                  </button>
                ) : null}
              </div>
            </div>
          </section>

          {/* 3. MAIN BOARD: dot_gym (2) 7-DAY RIBBON + AIRY SHIFT-GROUPED AGENDA */}
          <section className="py-12 md:py-16 bg-dark-surface border-b border-dark-outline-variant min-h-[520px]">
            <div className="max-w-[1160px] mx-auto px-4 md:px-10 flex flex-col gap-10">
              {/* Quiet 7-Day Selector Ribbon */}
              <div
                role="tablist"
                aria-label="روزهای هفته"
                className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"
              >
                {FULL_WEEKLY_DAYS.map((day, dayIdx) => {
                  const selected = selectedDay === day.id;
                  const count = filteredSessions.filter((s) => s.day === day.id).length;
                  return (
                    <Motion.button
                      key={day.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduce ? 0.16 : 0.48,
                        delay: reduce ? 0 : asymmetricDelay(dayIdx, 0.055),
                        ease: DG_EASE_SNAP,
                      }}
                      onClick={() => {
                        setAgendaSwitched(true);
                        setSelectedDay(day.id);
                      }}
                      className={`dg-lift-card relative flex flex-col items-start gap-1 p-4 rounded-lg text-right border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow ${
                        selected
                          ? "bg-dark-surface-container border-transparent"
                          : "bg-dark-surface-container-low border-dark-outline-variant hover:border-dark-outline"
                      }`}
                    >
                      {selected ? (
                        <Motion.span
                          layoutId="schedule-day-card-lock"
                          transition={DG_SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-0 rounded-lg border border-neon-yellow dg-neon-frame"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span
                        className={`relative z-10 font-headline text-[16px] font-bold transition-colors ${
                          selected ? "text-neon-yellow" : "text-dark-on-surface"
                        }`}
                      >
                        {day.label}
                      </span>
                      <span className="relative z-10 font-body text-[12px] text-dark-on-surface-variant tabular-nums">
                        {toPersianDigits(count)} سانس
                      </span>
                    </Motion.button>
                  );
                })}
              </div>

              {/* Active View: Airy Shift-Grouped Agenda (dot_gym (2)) or Linear Timeline */}
              <AnimatePresence mode="wait">
                {viewMode === "agenda" ? (
                  <Motion.div
                    key={`agenda-${selectedDay}-${categoryFilter}-${coachFilter}-${shiftFilter}`}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: reduce ? 0.16 : 0.28, ease: DG_EASE_OUT }}
                    className="flex flex-col gap-10"
                  >
                    {dayTimelineSessions.length === 0 ? (
                      <div className="bg-dark-surface-container-low border border-dashed border-dark-outline-variant rounded-xl p-14 text-center flex flex-col items-center gap-3">
                        <CalendarDays className="h-9 w-9 text-dark-outline" aria-hidden="true" />
                        <p className="font-headline text-[19px] font-bold text-dark-on-surface">
                          سانسی با این فیلتر در روز{" "}
                          {FULL_WEEKLY_DAYS.find((d) => d.id === selectedDay)?.label || "شنبه"} وجود ندارد
                        </p>
                        <p className="font-body text-[14px] text-dark-on-surface-variant">
                          فیلتر رشته یا مربی را تغییر دهید یا روز دیگری را انتخاب کنید.
                        </p>
                        {hasFilters ? (
                          <button
                            type="button"
                            onClick={() => {
                              setAgendaSwitched(true);
                              resetFilters();
                            }}
                            className="mt-2 inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-md border border-neon-amber/60 bg-dark-surface text-dark-accent-text font-label text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>نمایش همه سانس‌ها</span>
                          </button>
                        ) : null}
                      </div>
                    ) : (
                      SHIFT_BANDS.map((band, bandIdx) => {
                        if (shiftFilter !== "all" && shiftFilter !== band.id) return null;
                        const bandSessions = dayTimelineSessions.filter(
                          (s) => s.shift === band.id,
                        );
                        if (bandSessions.length === 0) return null;

                        const ShiftIcon = SHIFT_ICONS[band.id] || Sun;
                        const activeDayLabel =
                          FULL_WEEKLY_DAYS.find((d) => d.id === selectedDay)?.label || "شنبه";
                        const shiftDelay = asymmetricDelay(bandIdx, 0.14);

                        return (
                          <div key={band.id} className="flex flex-col gap-3.5">
                            {/* Shift Group Header */}
                            <div className="flex items-center justify-between gap-4 px-1">
                              <div className="flex items-center gap-2.5">
                                <ShiftIcon
                                  className="h-4.5 w-4.5 text-dark-orange-text shrink-0"
                                  aria-hidden="true"
                                />
                                <h2 className="font-headline text-[20px] font-bold text-dark-on-surface">
                                  نوبت {band.label}
                                </h2>
                                <span className="hidden sm:inline-block w-10">
                                  <HairlineDraw
                                    scrub={!agendaSwitched}
                                    className="h-[2px] dg-neon-line"
                                    delay={shiftDelay + 0.08}
                                    duration={0.62}
                                  />
                                </span>
                              </div>
                              <span
                                dir="ltr"
                                className="font-stat text-[12px] font-semibold text-dark-on-surface-variant tabular-nums"
                              >
                                {band.range}
                              </span>
                            </div>

                            {/* Airy Shift Card Container */}
                            <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl divide-y divide-dark-outline-variant overflow-hidden">
                              {bandSessions.map((session, rowIdx) => {
                                const meta =
                                  CATEGORY_META[session.category] || CATEGORY_META.strength;
                                const spotsLeft = Math.max(
                                  0,
                                  session.capacity - session.enrolled,
                                );
                                const statusTone =
                                  spotsLeft <= 2
                                    ? "amber"
                                    : session.category === "core"
                                      ? "lime"
                                      : "yellow";
                                const statusLabel =
                                  spotsLeft <= 2
                                    ? `${toPersianDigits(spotsLeft)} جای خالی`
                                    : `${toPersianDigits(spotsLeft)} جای خالی`;
                                const rowDelay = shiftDelay + asymmetricDelay(rowIdx, 0.12);
                                const rowMotion = agendaSwitched
                                  ? {
                                      initial: reduce ? { opacity: 0 } : { opacity: 0, x: 24 },
                                      animate: { opacity: 1, x: 0 },
                                    }
                                  : {
                                      initial: reduce ? { opacity: 0 } : { opacity: 0, x: 28 },
                                      whileInView: { opacity: 1, x: 0 },
                                      viewport: DG_VIEWPORT_ROW,
                                    };

                                return (
                                  <Motion.div
                                    key={session.id}
                                    {...rowMotion}
                                    transition={{
                                      duration: reduce ? 0.18 : 0.64,
                                      delay: reduce ? 0 : rowDelay,
                                      ease: DG_EASE_SNAP,
                                    }}
                                    className="dg-meter-row p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-5 hover:bg-dark-surface-container/65 transition-colors"
                                  >
                                    {/* Vertical Accent Bar + Time */}
                                    <div className="md:col-span-3 lg:col-span-2 flex items-center gap-3.5">
                                      <span
                                        className={`dg-row-time-dot inline-block w-1 h-9 rounded-full ${meta.bar} shrink-0`}
                                        aria-hidden="true"
                                      />
                                      <span
                                        dir="ltr"
                                        className="font-headline text-[16px] md:text-[17px] font-bold text-dark-on-surface tabular-nums"
                                      >
                                        {session.time}
                                      </span>
                                    </div>

                                    {/* Title & Category */}
                                    <div className="md:col-span-3 lg:col-span-3 flex flex-col gap-0.5">
                                      <Link
                                        to={`/program/${session.programSlug}`}
                                        className="font-headline text-[17px] font-bold text-dark-on-surface hover:text-dark-accent-text transition-colors"
                                      >
                                        {session.title}
                                      </Link>
                                      <div className="flex flex-wrap items-center gap-2">
                                        <span className={`font-label text-[12px] font-semibold ${meta.text}`}>
                                          {meta.label}
                                        </span>
                                        <span className="text-dark-outline text-[11px]" aria-hidden="true">·</span>
                                        <span className="font-body text-[12px] text-dark-on-surface-variant">
                                          {session.coach}
                                        </span>
                                      </div>
                                    </div>

                                    {/* Alive Capacity Bar + Sonar Beacon Pill */}
                                    <div className="md:col-span-4 lg:col-span-5">
                                      <LiveCapacityMeter
                                        enrolled={session.enrolled}
                                        capacity={session.capacity}
                                        statusLabel={statusLabel}
                                        statusTone={statusTone}
                                        barStyle={meta.meterStyle}
                                        delay={rowDelay + 0.14}
                                        playMode={agendaSwitched ? "mount" : "scroll"}
                                      />
                                    </div>

                                    {/* Action Button */}
                                    <div className="md:col-span-2 flex md:justify-end">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          openBooking({
                                            eyebrow: `رزرو ${activeDayLabel}`,
                                            heading: session.title,
                                            requestType: "class_booking",
                                            programTitle: `${session.title} — مربی ${session.coach}`,
                                            dayName: activeDayLabel,
                                            timeSlot: session.time,
                                          })
                                        }
                                        className="dg-row-cta dg-sheen-btn inline-flex items-center justify-center min-h-[44px] px-4 bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-md font-label text-[13px] font-semibold hover:border-neon-yellow hover:text-neon-yellow active:scale-[0.97] transition-[border-color,color,transform] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow whitespace-nowrap"
                                      >
                                        رزرو سانس
                                      </button>
                                    </div>
                                  </Motion.div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </Motion.div>
                ) : (
                  <Motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                  >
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
                            setAgendaSwitched(true);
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
