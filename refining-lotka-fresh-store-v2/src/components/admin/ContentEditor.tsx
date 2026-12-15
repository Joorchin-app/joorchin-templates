"use client";

import { useCallback, useEffect, useState } from "react";
import { ImagePlus, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { AdminHeader, api, Field, Notice } from "./ui";

type Spec = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "image";
  rows?: number;
  hint?: string;
};

type BlockSpec = {
  key: string;
  label: string;
  description: string;
  fields?: Spec[];
  /** for array-of-object blocks */
  itemFields?: Spec[];
  itemLabel?: string;
};

const OBJECTS: BlockSpec[] = [
  {
    key: "hero",
    label: "بنر اصلی",
    description: "اولین چیزی که بازدیدکننده می‌بیند.",
    fields: [
      { name: "eyebrow", label: "برچسب بالای عنوان", type: "text" },
      { name: "title", label: "عنوان اصلی", type: "textarea", rows: 2 },
      { name: "body", label: "متن توضیح", type: "textarea", rows: 4 },
      { name: "ctaPrimary", label: "دکمهٔ اول", type: "text" },
      { name: "ctaSecondary", label: "دکمهٔ دوم", type: "text" },
      { name: "image", label: "تصویر بنر", type: "image" },
    ],
  },
  {
    key: "promo",
    label: "بنر پیشنهاد",
    description: "نوار پیشنهاد ویژه در صفحهٔ خانه.",
    fields: [
      { name: "eyebrow", label: "برچسب", type: "text" },
      { name: "title", label: "عنوان", type: "text" },
      { name: "body", label: "متن", type: "textarea", rows: 3 },
      { name: "price", label: "قیمت (تومان)", type: "number" },
      { name: "cta", label: "متن دکمه", type: "text" },
      { name: "image", label: "تصویر", type: "image" },
    ],
  },
  {
    key: "home",
    label: "تیترهای صفحهٔ خانه",
    description: "عناوین بخش‌ها و نقل‌قول پیشخوان.",
    fields: [
      { name: "categoriesTitle", label: "عنوان بخش دسته‌ها", type: "text" },
      { name: "categoriesBody", label: "متن دسته‌ها", type: "textarea", rows: 2 },
      { name: "featuredTitle", label: "عنوان محصولات ویژه", type: "text" },
      { name: "featuredBody", label: "متن محصولات ویژه", type: "textarea", rows: 2 },
      { name: "servicesTitle", label: "عنوان خدمات", type: "text" },
      { name: "quote", label: "نقل‌قول", type: "textarea", rows: 3 },
      { name: "quoteBy", label: "گویندهٔ نقل‌قول", type: "text" },
    ],
  },
  {
    key: "about",
    label: "دربارهٔ لوتکا",
    description: "متن و تصویر معرفی فروشگاه.",
    fields: [
      { name: "title", label: "عنوان", type: "text" },
      { name: "body", label: "متن", type: "textarea", rows: 5 },
      { name: "image", label: "تصویر", type: "image" },
    ],
  },
];

const LISTS: BlockSpec[] = [
  {
    key: "services",
    label: "خدمات",
    description: "فهرست خدمات پیشخوان در صفحهٔ خانه و خدمات.",
    itemLabel: "خدمت",
    itemFields: [
      { name: "key", label: "شناسه", type: "text" },
      { name: "title", label: "عنوان", type: "text" },
      { name: "body", label: "توضیح", type: "textarea", rows: 3 },
      { name: "icon", label: "آیکون (truck / scissors / store / badge)", type: "text" },
    ],
  },
  {
    key: "faq",
    label: "سوالات متداول",
    description: "پرسش‌های صفحهٔ سوالات.",
    itemLabel: "پرسش",
    itemFields: [
      { name: "q", label: "پرسش", type: "textarea", rows: 2 },
      { name: "a", label: "پاسخ", type: "textarea", rows: 4 },
    ],
  },
  {
    key: "gallery",
    label: "گالری",
    description: "تصاویر صفحهٔ گالری.",
    itemLabel: "تصویر",
    itemFields: [
      { name: "image", label: "تصویر", type: "image" },
      { name: "caption", label: "زیرنویس", type: "text" },
    ],
  },
  {
    key: "testimonials",
    label: "نظر مشتریان",
    description: "نظرات بخش پایانی صفحهٔ خانه.",
    itemLabel: "نظر",
    itemFields: [
      { name: "name", label: "نام", type: "text" },
      { name: "city", label: "شهر", type: "text" },
      { name: "text", label: "متن", type: "textarea", rows: 4 },
    ],
  },
];

type AnyBlock = Record<string, unknown> | Record<string, unknown>[];

export default function ContentEditor() {
  const [blocks, setBlocks] = useState<Record<string, AnyBlock> | null>(null);
  const [active, setActive] = useState("hero");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    const res = await api<Record<string, AnyBlock>>("/api/admin/content");
    if (!res.ok) {
      setError(res.error);
      setBlocks({});
    } else setBlocks(res.data);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const spec = [...OBJECTS, ...LISTS].find((s) => s.key === active) ?? OBJECTS[0];
  const value = blocks?.[active];

  const setValue = (next: AnyBlock) =>
    setBlocks((b) => (b ? { ...b, [active]: next } : b));

  const setField = (name: string, v: unknown) => {
    if (Array.isArray(value)) return;
    setValue({ ...(value as Record<string, unknown>), [name]: v });
  };

  const setItemField = (index: number, name: string, v: unknown) => {
    if (!Array.isArray(value)) return;
    setValue(
      value.map((item, i) =>
        i === index ? { ...(item as Record<string, unknown>), [name]: v } : item,
      ),
    );
  };

  const upload = async (file: File, onDone: (url: string) => void) => {
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = (await res.json()) as { ok: boolean; url?: string; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "آپلود ناموفق بود");
      onDone(json.url!);
    } catch (e) {
      setError(e instanceof Error ? e.message : "آپلود ناموفق بود");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    setSaving(true);
    setError("");
    const res = await api("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: active, value }),
    });
    setSaving(false);
    if (!res.ok) return setError(res.error);
    setNotice(`«${spec.label}» ذخیره شد`);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const renderField = (f: Spec, val: unknown, onChange: (v: unknown) => void) => {
    if (f.type === "image") {
      return (
        <Field key={f.name} label={f.label} span hint={f.hint}>
          <div className="flex flex-wrap items-center gap-3">
            {typeof val === "string" && val && (
              <div className="h-20 w-28 shrink-0 border border-kraft-line bg-kraft-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={val} alt="" className="h-full w-full object-cover" />
              </div>
            )}
            <label className="btn-outline cursor-pointer">
              {uploading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <ImagePlus size={16} />
              )}
              انتخاب تصویر
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], onChange)}
              />
            </label>
            <input
              value={typeof val === "string" ? val : ""}
              onChange={(e) => onChange(e.target.value)}
              dir="ltr"
              placeholder="/images/…"
              className="field min-w-[220px] flex-1"
            />
          </div>
        </Field>
      );
    }
    if (f.type === "textarea") {
      return (
        <Field key={f.name} label={f.label} span hint={f.hint}>
          <textarea
            value={typeof val === "string" ? val : ""}
            rows={f.rows ?? 3}
            onChange={(e) => onChange(e.target.value)}
            className="field resize-y"
          />
        </Field>
      );
    }
    if (f.type === "number") {
      return (
        <Field key={f.name} label={f.label} hint={f.hint}>
          <input
            type="number"
            value={typeof val === "number" ? val : 0}
            onChange={(e) => onChange(Number(e.target.value))}
            dir="ltr"
            className="field num"
          />
        </Field>
      );
    }
    return (
      <Field key={f.name} label={f.label} hint={f.hint}>
        <input
          value={typeof val === "string" ? val : ""}
          onChange={(e) => onChange(e.target.value)}
          className="field"
        />
      </Field>
    );
  };

  const allSpecs = [...OBJECTS, ...LISTS];

  return (
    <>
      <AdminHeader
        eyebrow="محتوا"
        title="محتوای سایت"
        description="متن‌ها، بنرها و تصاویر صفحهٔ خانه، گالری، خدمات و سوالات — پس از ذخیره، سایت عمومی همان را نشان می‌دهد."
      />

      <div className="grid gap-6 lg:grid-cols-[210px_1fr]">
        <nav aria-label="بخش‌های محتوا">
          <ul className="grid gap-1 lg:sticky lg:top-6">
            {allSpecs.map((s) => (
              <li key={s.key}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(s.key);
                    setNotice("");
                    setError("");
                  }}
                  className={`w-full border-r-4 px-3 py-2.5 text-right text-[0.9rem] font-bold transition-colors ${
                    active === s.key
                      ? "border-persimmon bg-paper text-pine"
                      : "border-transparent text-ink-soft hover:bg-paper/70 hover:text-pine"
                  }`}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section className="min-w-0 border border-kraft-line bg-paper p-5 sm:p-7">
          <div className="mb-5 border-b border-kraft-line pb-4">
            <h2 className="font-display text-xl text-pine">{spec.label}</h2>
            <p className="mt-1.5 text-sm text-ink-soft">{spec.description}</p>
          </div>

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

          {blocks === null ? (
            <div className="grid gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-14 animate-pulse bg-kraft/70" />
              ))}
            </div>
          ) : Array.isArray(value) ? (
            <div className="grid gap-4">
              {value.map((item, i) => (
                <fieldset
                  key={i}
                  className="relative grid gap-4 border border-kraft-line bg-kraft/40 p-4 sm:grid-cols-2"
                >
                  <legend className="eyebrow px-2 text-persimmon">
                    {spec.itemLabel} {i + 1}
                  </legend>
                  {spec.itemFields?.map((f) =>
                    renderField(f, (item as Record<string, unknown>)[f.name], (v) =>
                      setItemField(i, f.name, v),
                    ),
                  )}
                  <button
                    type="button"
                    aria-label="حذف"
                    onClick={() =>
                      setValue((value as Record<string, unknown>[]).filter((_, j) => j !== i))
                    }
                    className="absolute left-3 top-3 grid h-8 w-8 place-items-center border border-kraft-line text-danger hover:bg-danger hover:text-white"
                  >
                    <Trash2 size={14} />
                  </button>
                </fieldset>
              ))}
              <button
                type="button"
                className="btn-outline w-fit"
                onClick={() =>
                  setValue([
                    ...(value as Record<string, unknown>[]),
                    Object.fromEntries(
                      (spec.itemFields ?? []).map((f) => [f.name, f.type === "number" ? 0 : ""]),
                    ),
                  ])
                }
              >
                <Plus size={16} /> افزودن {spec.itemLabel}
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {spec.fields?.map((f) =>
                renderField(
                  f,
                  (value as Record<string, unknown>)?.[f.name],
                  (v) => setField(f.name, v),
                ),
              )}
            </div>
          )}

          <div className="mt-6 flex items-center gap-3 border-t border-kraft-line pt-5">
            <button type="button" onClick={save} disabled={saving || !blocks} className="btn-solid">
              {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={16} />}
              ذخیرهٔ {spec.label}
            </button>
            <span className="text-[0.75rem] text-ink-faint">
              تغییرات بلافاصله در سایت عمومی اعمال می‌شود.
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
