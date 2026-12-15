"use client";

import { useCallback, useEffect, useState } from "react";
import { Field, Notice, Panel, RowSkeleton, TextArea, TextInput, inputClass } from "@/components/admin/ui";
import { api } from "@/lib/client";

type Settings = Record<string, Record<string, unknown>>;

const GENERAL_FIELDS: { key: string; label: string; type?: "text" | "number" }[] = [
  { key: "storeName", label: "نام فروشگاه" },
  { key: "storeNameEn", label: "نام انگلیسی" },
  { key: "tagline", label: "شعار" },
  { key: "phone", label: "تلفن فروشگاه" },
  { key: "mobile", label: "شمارهٔ سفارش" },
  { key: "whatsapp", label: "واتس‌اپ" },
  { key: "address", label: "نشانی" },
  { key: "hours", label: "ساعت کاری" },
  { key: "instagram", label: "اینستاگرام" },
  { key: "telegram", label: "تلگرام" },
  { key: "email", label: "ایمیل" },
  { key: "currency", label: "واحد پول" },
  { key: "deliveryFee", label: "هزینهٔ ارسال (تومان)", type: "number" },
  { key: "freeDeliveryOver", label: "ارسال رایگان از (تومان)", type: "number" },
  { key: "minOrder", label: "حداقل سفارش (تومان)", type: "number" },
];

const UI_FIELDS: { key: string; label: string }[] = [
  { key: "announcement", label: "نوار اطلاعیهٔ بالای سایت" },
  { key: "ticker", label: "متن نوار روان (تیکر)" },
];

export function SettingsManager() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await api<{ settings: Settings }>("/api/admin/settings");
      setSettings(res.settings ?? {});
    } catch (err) {
      setSettings({});
      setError(err instanceof Error ? err.message : "تنظیمات بارگذاری نشدند.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, attempt]);

  const saveSection = async (key: string) => {
    if (!settings) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await api("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify({ key, value: settings[key] ?? {} }),
      });
      setNotice(`تنظیمات «${key === "general" ? "فروشگاه" : "ظاهر"}» ذخیره شد.`);
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  if (!settings) {
    return (
      <div className="space-y-5">
        <RowSkeleton rows={5} />
      </div>
    );
  }

  const general = (settings.general ?? {}) as Record<string, string | number>;
  const ui = (settings.ui ?? {}) as Record<string, string>;

  const setGeneral = (k: string, v: string | number) =>
    setSettings((s) => ({
      ...(s ?? {}),
      general: { ...((s?.general ?? {}) as Record<string, unknown>), [k]: v },
    }));
  const setUi = (k: string, v: string) =>
    setSettings((s) => ({
      ...(s ?? {}),
      ui: { ...((s?.ui ?? {}) as Record<string, unknown>), [k]: v },
    }));

  return (
    <div className="space-y-5">
      <Notice tone="ok">{notice}</Notice>
      <Notice tone="error">{error}</Notice>

      <Panel
        title="اطلاعات فروشگاه"
        description="در سربرگ، پاورقی و صفحهٔ تماس نمایش داده می‌شود."
        actions={
          <button
            type="button"
            onClick={() => saveSection("general")}
            disabled={busy}
            className="rounded-full bg-deep px-5 py-2.5 text-[0.85rem] font-bold text-ice transition hover:bg-ink disabled:opacity-60"
          >
            {busy ? "در حال ذخیره…" : "ذخیره"}
          </button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GENERAL_FIELDS.map((f) => (
            <Field key={f.key} label={f.label}>
              <TextInput
                value={String(general[f.key] ?? "")}
                onChange={(e) =>
                  setGeneral(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)
                }
                type={f.type === "number" ? "number" : "text"}
                className={f.type === "number" ? `${inputClass} num` : undefined}
              />
            </Field>
          ))}
        </div>
      </Panel>

      <Panel
        title="ظاهر و پیام‌ها"
        description="نوار اطلاعیه و متن روان بالای صفحه."
        actions={
          <button
            type="button"
            onClick={() => saveSection("ui")}
            disabled={busy}
            className="rounded-full bg-deep px-5 py-2.5 text-[0.85rem] font-bold text-ice transition hover:bg-ink disabled:opacity-60"
          >
            ذخیره
          </button>
        }
      >
        <div className="space-y-4">
          {UI_FIELDS.map((f) => (
            <Field key={f.key} label={f.label}>
              <TextArea
                rows={f.key === "ticker" ? 2 : 1}
                value={ui[f.key] ?? ""}
                onChange={(e) => setUi(f.key, e.target.value)}
              />
            </Field>
          ))}
        </div>
      </Panel>

      <Panel title="پیکربندی اتصال">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-lg border border-line p-3">
            <dt className="eyebrow">منبع داده</dt>
            <dd className="mt-1 font-heading font-bold">
              {process.env.NEXT_PUBLIC_JOORCHIN_APP_ID ? "Joorchin SDK" : "PostgreSQL محلی"}
            </dd>
          </div>
          <div className="rounded-lg border border-line p-3">
            <dt className="eyebrow">متغیر پیکربندی</dt>
            <dd dir="ltr" className="mt-1 text-left font-mono text-[0.75rem] text-ink-soft">
              NEXT_PUBLIC_JOORCHIN_APP_ID
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-[0.8rem] leading-relaxed text-ink-soft">
          با تنظیم این متغیر، همهٔ خواندن‌ها و نوشتن‌ها (محصولات، دسته‌ها، محتوا، تنظیمات،
          سفارش‌ها، رسانه‌ها و ورود مدیر) از طریق <code>@joorchin/client-sdk</code> انجام
          می‌شود؛ نام مدل‌ها همان نام‌های این‌جا است.
        </p>
      </Panel>
    </div>
  );
}
