"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { AdminHeader, api, Field, Notice } from "./ui";
import type { SiteConfig } from "@/lib/content";

export default function SettingsForm() {
  const [form, setForm] = useState<SiteConfig | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<Record<string, unknown>>("/api/admin/content").then((res) => {
      if (!res.ok) setError(res.error);
      else setForm((res.data["site"] as SiteConfig | undefined) ?? null);
    });
  }, []);

  const set = <K extends keyof SiteConfig>(k: K, v: SiteConfig[K]) =>
    setForm((f) => (f ? { ...f, [k]: v } : f));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setError("");
    const res = await api("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "site", value: form }),
    });
    setSaving(false);
    if (!res.ok) return setError(res.error);
    setNotice("تنظیمات ذخیره شد");
    window.setTimeout(() => setNotice(""), 3200);
  };

  return (
    <>
      <AdminHeader
        eyebrow="پیکربندی"
        title="تنظیمات فروشگاه"
        description="اطلاعات هویتی، تماس و پیکربندی فروشگاه که در سراسر سایت استفاده می‌شود."
      />

      {error && (
        <div className="mb-4">
          <Notice kind="error">{error}</Notice>
        </div>
      )}
      {notice && (
        <div className="mb-4">
          <Notice kind="success">{notice}</Notice>
        </div>
      )}

      {!form ? (
        <div className="grid gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse border border-kraft-line bg-kraft/60" />
          ))}
        </div>
      ) : (
        <form onSubmit={save} className="grid gap-6">
          <section className="border border-kraft-line bg-paper p-5 sm:p-7">
            <h2 className="mb-4 border-b border-kraft-line pb-3 font-display text-lg text-pine">
              هویت برند
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="نام فروشگاه">
                <input
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className="field"
                />
              </Field>
              <Field label="شعار">
                <input
                  value={form.tagline}
                  onChange={(e) => set("tagline", e.target.value)}
                  className="field"
                />
              </Field>
              <Field label="نام لاتین (کوچک)">
                <input
                  value={form.latin}
                  onChange={(e) => set("latin", e.target.value)}
                  dir="ltr"
                  className="field num"
                />
              </Field>
              <Field label="شهر">
                <input
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  className="field"
                />
              </Field>
            </div>
          </section>

          <section className="border border-kraft-line bg-paper p-5 sm:p-7">
            <h2 className="mb-4 border-b border-kraft-line pb-3 font-display text-lg text-pine">
              تماس و نشانی
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="تلفن (نمایشی)">
                <input
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className="field"
                />
              </Field>
              <Field label="تلفن (برای تماس)" hint="فرمت بین‌المللی، مثال 981342220000">
                <input
                  value={form.phoneHref}
                  onChange={(e) => set("phoneHref", e.target.value)}
                  dir="ltr"
                  className="field num"
                />
              </Field>
              <Field label="نشانی" span>
                <textarea
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                  rows={2}
                  className="field resize-y"
                />
              </Field>
              <Field label="ساعت کاری" span>
                <input
                  value={form.hours}
                  onChange={(e) => set("hours", e.target.value)}
                  className="field"
                />
              </Field>
              <Field label="اینستاگرام">
                <input
                  value={form.instagram}
                  onChange={(e) => set("instagram", e.target.value)}
                  dir="ltr"
                  className="field"
                />
              </Field>
              <Field label="شناسهٔ مالیاتی">
                <input
                  value={form.taxId}
                  onChange={(e) => set("taxId", e.target.value)}
                  className="field"
                />
              </Field>
            </div>
          </section>

          <section className="border border-kraft-line bg-paper p-5 sm:p-7">
            <h2 className="mb-4 border-b border-kraft-line pb-3 font-display text-lg text-pine">
              اطلاعیه و ارسال
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="متن نوار اطلاعیه" span>
                <input
                  value={form.announcement}
                  onChange={(e) => set("announcement", e.target.value)}
                  className="field"
                />
              </Field>
              <Field label="سقف ارسال رایگان (تومان)">
                <input
                  type="number"
                  min={0}
                  value={form.freeShippingFrom}
                  onChange={(e) => set("freeShippingFrom", Number(e.target.value))}
                  dir="ltr"
                  className="field num"
                />
              </Field>
              <Field label="واحد پول">
                <input
                  value={form.currency}
                  onChange={(e) => set("currency", e.target.value)}
                  className="field"
                />
              </Field>
            </div>
          </section>

          <div>
            <button type="submit" disabled={saving} className="btn-solid">
              {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={16} />}
              ذخیرهٔ تنظیمات
            </button>
          </div>
        </form>
      )}
    </>
  );
}
