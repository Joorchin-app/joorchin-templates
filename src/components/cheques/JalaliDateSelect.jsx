/**
 * انتخاب تاریخ شمسی — سه فهرست روز/ماه/سال با تبدیل داخلی به کلید میلادی.
 * برای کاربر ایرانی جایگزین بهتری برای input[type=date] میلادی است.
 */

import { useMemo } from "react";
import { faNum, faInt } from "@/lib/fa-num";
import {
  JALALI_MONTHS,
  dateKey,
  jalaliMonthLength,
  toGregorian,
  toJalali,
  WEEKDAYS_LONG,
  persianWeekday,
} from "@/lib/jalali";
import { NativeSelect } from "@/components/ui/select";
import { cn } from "@/lib/utils";

/**
 * @param {{label?: string, value: string, onChange: (key: string) => void, id?: string, error?: string, className?: string}} props
 * `value` کلید میلادی YYYY-MM-DD؛ خالی یعنی هنوز انتخاب نشده.
 */
export function JalaliDateSelect({ label, value, onChange, id, error, className }) {
  const selected = useMemo(() => {
    if (value) {
      const parsed = new Date(`${value}T12:00:00`);
      if (!Number.isNaN(parsed.getTime())) return toJalali(parsed);
    }
    return null;
  }, [value]);

  const jy = selected?.jy;
  const jm = selected?.jm;
  const jd = selected?.jd;

  const currentJy = toJalali(new Date()).jy;
  const years = useMemo(() => {
    const start = 1395;
    const end = currentJy + 3;
    const list = [];
    for (let year = start; year <= end; year += 1) list.push(year);
    return list;
  }, [currentJy]);

  const monthLength = jy && jm ? jalaliMonthLength(jy, jm) : 31;
  const days = useMemo(() => {
    const list = [];
    for (let day = 1; day <= monthLength; day += 1) list.push(day);
    return list;
  }, [monthLength]);

  const emit = (year, month, day) => {
    if (!year || !month || !day) return;
    const gregorian = toGregorian(Number(year), Number(month), Number(day));
    onChange(dateKey(gregorian));
  };

  const handle = (part) => (event) => {
    const next = { jy, jm, jd };
    if (part === "year") next.jy = Number(event.target.value);
    if (part === "month") next.jm = Number(event.target.value);
    if (part === "day") next.jd = Number(event.target.value);
    if (!next.jy || !next.jm || !next.jd) return;
    const maxDay = jalaliMonthLength(next.jy, next.jm);
    emit(next.jy, next.jm, Math.min(next.jd, maxDay));
  };

  const helper = selected
    ? `${WEEKDAYS_LONG[persianWeekday(toGregorian(jy, jm, jd))]} ${faNum(jd)} ${JALALI_MONTHS[jm - 1]} ${faNum(jy)}`
    : "";

  return (
    <div className={cn("space-y-1.5", className)}>
      {label ? (
        <label htmlFor={id ? `${id}-day` : undefined} className="block text-sm font-medium">
          {label}
        </label>
      ) : null}
      <div className="grid grid-cols-3 gap-2">
        <NativeSelect
          id={id ? `${id}-day` : undefined}
          aria-label="روز"
          value={jd ?? ""}
          onChange={handle("day")}
          className="tabular-nums"
        >
          <option value="" disabled>
            روز
          </option>
          {days.map((day) => (
            <option key={day} value={day}>
              {faNum(day)}
            </option>
          ))}
        </NativeSelect>
        <NativeSelect
          id={id ? `${id}-month` : undefined}
          aria-label="ماه"
          value={jm ?? ""}
          onChange={handle("month")}
        >
          <option value="" disabled>
            ماه
          </option>
          {JALALI_MONTHS.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </NativeSelect>
        <NativeSelect
          id={id ? `${id}-year` : undefined}
          aria-label="سال"
          value={jy ?? ""}
          onChange={handle("year")}
          className="tabular-nums"
        >
          <option value="" disabled>
            سال
          </option>
          {years.map((year) => (
            <option key={year} value={year}>
              {faInt(year)}
            </option>
          ))}
        </NativeSelect>
      </div>
      {helper ? (
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {helper}
        </p>
      ) : null}
      {error ? (
        <p className="text-xs font-medium text-state-error-ink" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default JalaliDateSelect;
