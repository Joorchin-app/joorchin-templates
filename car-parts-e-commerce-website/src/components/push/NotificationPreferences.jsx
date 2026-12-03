/**
 * Per-topic opt-out + quiet hours. Platform-owned. Changes save immediately;
 * the server honors them at send time in the visitor's own timezone.
 *
 *   <NotificationPreferences topicLabels={{ orders: 'وضعیت سفارش' }} />
 */
import { useEffect, useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import {
  getPreferences,
  getPushConfig,
  setPreferences,
  usePushNotifications,
} from '@/api/plugins/push';

export default function NotificationPreferences({ push, topicLabels = {}, className }) {
  const own = usePushNotifications();
  const { state } = push ?? own;
  const [config, setConfig] = useState(null);
  const [prefs, setPrefs] = useState(null);
  const [failed, setFailed] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    if (state !== 'subscribed') return undefined;
    let alive = true;
    void Promise.all([getPushConfig(), getPreferences()])
      .then(([nextConfig, nextPrefs]) => {
        if (!alive) return;
        setConfig(nextConfig);
        setPrefs(nextPrefs);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [state]);

  if (state !== 'subscribed') return null;
  if (failed) {
    return (
      <p dir="rtl" lang="fa" role="alert" className="text-sm text-destructive">
        تنظیمات اعلان بارگذاری نشد. صفحه را دوباره باز کنید.
      </p>
    );
  }
  if (!prefs || !config) {
    return (
      <div
        dir="rtl"
        aria-busy="true"
        aria-label="در حال بارگذاری تنظیمات اعلان"
        className={cn('h-40 rounded-surface bg-subtle motion-safe:animate-pulse', className)}
      />
    );
  }

  // Optimistic: flip locally, persist, roll back on failure.
  const save = async (patch) => {
    const previous = prefs;
    setSaveFailed(false);
    setPrefs({ ...prefs, ...patch });
    try {
      setPrefs(await setPreferences(patch));
    } catch {
      setPrefs(previous);
      setSaveFailed(true);
    }
  };

  const quiet = prefs.quietHours;
  const timeClass =
    'h-11 w-28 rounded-control border border-input bg-background px-3 text-base disabled:opacity-50';

  return (
    <section dir="rtl" lang="fa" className={cn('space-y-6', className)}>
      {saveFailed ? (
        <p role="alert" className="text-sm text-destructive">
          تغییر ذخیره نشد و به حالت قبل برگشت. دوباره تلاش کنید.
        </p>
      ) : null}
      {config.topics.length ? (
        <div>
          <h3 className="mb-2 text-sm font-medium">موضوع‌های اعلان</h3>
          <ul className="divide-y rounded-surface border">
            {config.topics.map((topic) => {
              const on = prefs.topics[topic] !== false;
              const label = topicLabels[topic] ?? topic;
              return (
                <li key={topic} className="flex min-h-14 items-center justify-between gap-3 px-3">
                  <span id={`push-topic-${topic}`} className="text-sm">
                    {label}
                  </span>
                  <Switch
                    checked={on}
                    aria-labelledby={`push-topic-${topic}`}
                    onCheckedChange={(next) =>
                      save({ topics: { ...prefs.topics, [topic]: next } })
                    }
                  />
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <div>
        <div className="flex min-h-14 items-center justify-between gap-3">
          <span id="push-quiet-label" className="text-sm font-medium">
            ساعت سکوت
          </span>
          <Switch
            checked={quiet.enabled}
            aria-labelledby="push-quiet-label"
            onCheckedChange={(next) => save({ quietHours: { ...quiet, enabled: next } })}
          />
        </div>
        <p className="text-xs leading-6 text-muted-foreground">
          در این بازه اعلان‌های غیرضروری ارسال نمی‌شود.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            از
            <input
              type="time"
              disabled={!quiet.enabled}
              value={quiet.start}
              onChange={(event) =>
                save({ quietHours: { ...quiet, start: event.target.value } })
              }
              style={{ textAlign: 'inherit' }}
              className={timeClass}
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            تا
            <input
              type="time"
              disabled={!quiet.enabled}
              value={quiet.end}
              onChange={(event) =>
                save({ quietHours: { ...quiet, end: event.target.value } })
              }
              style={{ textAlign: 'inherit' }}
              className={timeClass}
            />
          </label>
        </div>
      </div>
    </section>
  );
}
