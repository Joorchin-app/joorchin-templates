/**
 * Personal reminder form: time + weekdays, scheduled server-side in the
 * visitor's own timezone. Platform-owned.
 *
 *   <ReminderTimePicker title="وقت دارو" body="زمان مصرف دارو است" url="/today" />
 */
import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  cancelReminder,
  getTimeZone,
  listReminders,
  scheduleReminder,
  usePushNotifications,
} from '@/api/plugins/push';

// Persian week starts on Saturday. Values follow Date#getDay (0 = Sunday).
const WEEK = [
  { day: 6, label: 'ش', name: 'شنبه' },
  { day: 0, label: 'ی', name: 'یکشنبه' },
  { day: 1, label: 'د', name: 'دوشنبه' },
  { day: 2, label: 'س', name: 'سه‌شنبه' },
  { day: 3, label: 'چ', name: 'چهارشنبه' },
  { day: 4, label: 'پ', name: 'پنجشنبه' },
  { day: 5, label: 'ج', name: 'جمعه' },
];
const ALL_DAYS = WEEK.map(({ day }) => day);

function describeDays(days) {
  if (!days?.length || days.length === 7) return 'هر روز';
  return WEEK.filter(({ day }) => days.includes(day))
    .map(({ name }) => name)
    .join('، ');
}

export default function ReminderTimePicker({
  title = 'یادآور',
  body = '',
  url,
  push,
  defaultTime = '07:00',
  onScheduled,
  className,
}) {
  const own = usePushNotifications();
  const { state } = push ?? own;
  const [time, setTime] = useState(defaultTime);
  const [days, setDays] = useState(ALL_DAYS);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState(false);
  const [removing, setRemoving] = useState(null);
  const [reminders, setReminders] = useState([]);
  const tz = getTimeZone();

  const load = useCallback(async () => {
    try {
      const result = await listReminders();
      setReminders(result?.data ?? []);
    } catch {
      setReminders([]);
    }
  }, []);

  useEffect(() => {
    if (state === 'subscribed') void load();
  }, [state, load]);

  const toggleDay = (day) => {
    setSaved(false);
    setDays((current) =>
      current.includes(day) ? current.filter((d) => d !== day) : [...current, day],
    );
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!days.length) return;
    setSaving(true);
    setError(false);
    setSaved(false);
    try {
      const saved = await scheduleReminder({
        title,
        body,
        url,
        time,
        days: days.length === 7 ? undefined : days,
      });
      await load();
      setSaved(true);
      onScheduled?.(saved);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    setRemoving(id);
    setError(false);
    try {
      await cancelReminder(id);
      await load();
    } catch {
      setError(true);
    } finally {
      setRemoving(null);
    }
  };

  if (state !== 'subscribed') {
    return (
      <p dir="rtl" lang="fa" className={cn('text-sm leading-7 text-muted-foreground', className)}>
        برای تنظیم یادآور، اول اعلان‌ها را فعال کنید.
      </p>
    );
  }

  return (
    <form dir="rtl" lang="fa" onSubmit={submit} className={cn('space-y-4', className)}>
      <div className="space-y-2">
        <label htmlFor="push-reminder-time" className="text-sm font-medium">
          ساعت یادآوری
        </label>
        <input
          id="push-reminder-time"
          type="time"
          required
          value={time}
          onChange={(event) => {
            setTime(event.target.value);
            setSaved(false);
          }}
          style={{ textAlign: 'inherit' }}
          className="block h-11 w-full max-w-40 rounded-control border border-input bg-background px-3 text-base"
        />
        <p className="text-xs text-muted-foreground">منطقهٔ زمانی شما: {tz}</p>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">روزها</legend>
        <div className="flex flex-wrap gap-2">
          {WEEK.map(({ day, label, name }) => {
            const on = days.includes(day);
            return (
              <button
                key={day}
                type="button"
                aria-pressed={on}
                aria-label={name}
                onClick={() => toggleDay(day)}
                className={cn(
                  'size-11 rounded-pill border text-sm active:scale-[0.97] transition-[transform,background-color,color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  on
                    ? 'border-transparent bg-primary text-primary-foreground'
                    : 'bg-background text-muted-foreground [@media(hover:hover)]:hover:bg-subtle',
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <Button
        type="submit"
        className="min-h-11 active:scale-[0.97] transition-[transform,background-color,color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:active:scale-100"
        disabled={saving || !days.length}
        aria-busy={saving}
      >
        {saving ? 'در حال ثبت…' : 'ثبت یادآور'}
      </Button>
      {!days.length ? (
        <p className="text-xs text-muted-foreground">حداقل یک روز را انتخاب کنید.</p>
      ) : null}
      {saved ? (
        <p role="status" className="text-sm text-muted-foreground">
          یادآور ثبت شد؛ در ساعت انتخابی برایتان اعلان می‌فرستیم.
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          انجام نشد. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.
        </p>
      ) : null}

      {reminders.length ? (
        <ul className="divide-y rounded-surface border">
          {reminders.map((reminder) => (
            <li key={reminder.id} className="flex items-center justify-between gap-3 p-3 text-sm">
              <span className="min-w-0">
                <span className="font-medium">{reminder.time}</span>
                <span className="text-muted-foreground"> · {describeDays(reminder.days)}</span>
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="min-h-11 active:scale-[0.97] transition-[transform,background-color,color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:active:scale-100"
                disabled={removing === reminder.id}
                onClick={() => remove(reminder.id)}
              >
                {removing === reminder.id ? 'در حال حذف…' : 'حذف'}
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
