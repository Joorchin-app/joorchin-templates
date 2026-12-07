import { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { GalleryImageField, SingleImageField } from "@/features/dashboard/ImageField";
import { slugify } from "@/features/dashboard/schema";

function initForm(meta, item) {
  const initial = {};
  for (const f of meta.fields) {
    const val = item?.[f.key];
    if (f.type === "bilingual" || f.type === "bilingualArea") {
      initial[f.key] = {
        fa: typeof val === "string" ? val : val?.fa || "",
        en: typeof val === "string" ? val : val?.en || "",
      };
    } else if (f.type === "boolean") {
      initial[f.key] = val !== undefined ? Boolean(val) : Boolean(f.defaultValue);
    } else if (f.type === "number") {
      initial[f.key] = val !== undefined && val !== null ? String(val) : "";
    } else if (f.type === "imageList") {
      initial[f.key] = Array.isArray(val) ? val : [];
    } else {
      initial[f.key] = val ?? "";
    }
  }
  return initial;
}

function buildPayload(meta, form) {
  const payload = {};
  for (const f of meta.fields) {
    const val = form[f.key];
    if (f.type === "bilingual" || f.type === "bilingualArea") {
      const fa = String(val?.fa || "").trim();
      const en = String(val?.en || "").trim();
      if (fa || en || f.required) {
        payload[f.key] = { fa: fa || en, en: en || fa };
      }
    } else if (f.type === "slug") {
      const source = meta.slugSource ? form[meta.slugSource] : null;
      const fallback = source?.en || source?.fa || "";
      payload[f.key] = String(val || "").trim() || slugify(fallback);
    } else if (f.type === "number") {
      if (val !== "" && Number.isFinite(Number(val))) payload[f.key] = Number(val);
    } else if (f.type === "boolean") {
      payload[f.key] = Boolean(val);
    } else if (f.type === "imageList") {
      if (Array.isArray(val) && val.length) payload[f.key] = val;
    } else {
      const str = String(val || "").trim();
      if (str || f.required) payload[f.key] = str;
    }
  }
  return payload;
}

export default function EntityModal({ open, meta, item, locale, onClose, onSave }) {
  const isFa = locale === "fa";
  const [form, setForm] = useState(() => initForm(meta, item));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const raf = requestAnimationFrame(() => setEntered(true));
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = buildPayload(meta, form);
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err?.message || (isFa ? "ذخیره اطلاعات ناموفق بود" : "Failed to save changes"));
    } finally {
      setSaving(false);
    }
  };

  const title = item?._id
    ? (isFa ? `ویرایش ${meta.singular.fa}` : `Edit ${meta.singular.en}`)
    : (isFa ? `افزودن ${meta.singular.fa} جدید` : `New ${meta.singular.en}`);

  const inputCls =
    "w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 transition-colors duration-150 ease-out focus:border-stone-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900/15";

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 p-4 transition-opacity duration-200 ease-out ${
        entered ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-[#F7F6F3] shadow-lg transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          entered ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200/80 bg-white px-6 py-4">
          <h2 className="text-base font-medium text-stone-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isFa ? "بستن" : "Close"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition-[transform,background-color,color] duration-150 ease-out hover:bg-stone-100 hover:text-stone-900 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900/20"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {meta.fields.map((f) => {
            const label = isFa ? f.label.fa : f.label.en;
            if (f.type === "boolean") {
              return (
                <label
                  key={f.key}
                  className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-stone-200/80 bg-white px-4 py-2.5 transition-colors duration-150 ease-out hover:border-stone-300"
                >
                  <span className="text-sm font-medium text-stone-800">{label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(form[f.key])}
                    onChange={(e) => setField(f.key, e.target.checked)}
                    className="h-4 w-4 accent-stone-900"
                  />
                </label>
              );
            }
            if (f.type === "bilingual" || f.type === "bilingualArea") {
              const Tag = f.type === "bilingualArea" ? "textarea" : "input";
              return (
                <div key={f.key} className="space-y-1.5">
                  <span className="block text-sm font-medium text-stone-800">
                    {label} {f.required ? <span className="text-red-500">*</span> : null}
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="space-y-1">
                      <span className="text-xs text-stone-500">فارسی</span>
                      <Tag
                        dir="rtl"
                        rows={f.type === "bilingualArea" ? 3 : undefined}
                        required={f.required && !form[f.key]?.en}
                        value={form[f.key]?.fa || ""}
                        onChange={(e) => setField(f.key, { ...form[f.key], fa: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs text-stone-500">English</span>
                      <Tag
                        dir="ltr"
                        rows={f.type === "bilingualArea" ? 3 : undefined}
                        value={form[f.key]?.en || ""}
                        onChange={(e) => setField(f.key, { ...form[f.key], en: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>
              );
            }
            if (f.type === "image") {
              return (
                <div key={f.key} className="space-y-1.5">
                  <span className="block text-sm font-medium text-stone-800">
                    {label} {f.required ? <span className="text-red-500">*</span> : null}
                  </span>
                  <SingleImageField value={form[f.key]} onChange={(v) => setField(f.key, v)} locale={locale} />
                </div>
              );
            }
            if (f.type === "imageList") {
              return (
                <div key={f.key} className="space-y-1.5">
                  <span className="block text-sm font-medium text-stone-800">{label}</span>
                  <GalleryImageField value={form[f.key]} onChange={(v) => setField(f.key, v)} locale={locale} />
                </div>
              );
            }
            if (f.type === "select") {
              return (
                <label key={f.key} className="block space-y-1.5">
                  <span className="block text-sm font-medium text-stone-800">
                    {label} {f.required ? <span className="text-red-500">*</span> : null}
                  </span>
                  <select
                    required={f.required}
                    value={form[f.key] || ""}
                    onChange={(e) => setField(f.key, e.target.value)}
                    className={inputCls}
                  >
                    <option value="">{isFa ? "انتخاب کنید" : "Select"}</option>
                    {f.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {isFa ? opt.label.fa : opt.label.en}
                      </option>
                    ))}
                  </select>
                </label>
              );
            }
            return (
              <label key={f.key} className="block space-y-1.5">
                <span className="block text-sm font-medium text-stone-800">
                  {label} {f.required && f.type !== "slug" ? <span className="text-red-500">*</span> : null}
                </span>
                <input
                  type={f.type === "number" ? "number" : "text"}
                  dir={f.type === "slug" || f.type === "number" ? "ltr" : undefined}
                  required={f.required && f.type !== "slug"}
                  placeholder={f.type === "slug" ? (isFa ? "در صورت خالی بودن خودکار ساخته می‌شود" : "Auto-generated if blank") : undefined}
                  value={form[f.key] ?? ""}
                  onChange={(e) => setField(f.key, e.target.value)}
                  className={inputCls}
                />
              </label>
            );
          })}

          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {error}
            </div>
          ) : null}

          <div className="flex items-center justify-end gap-2 border-t border-stone-200/80 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] cursor-pointer rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-[transform,background-color] duration-150 ease-out hover:bg-stone-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900/20"
            >
              {isFa ? "انصراف" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-[#8C5A3C] px-5 py-2 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/40"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {saving ? (isFa ? "در حال ذخیره..." : "Saving...") : (isFa ? "ذخیره" : "Save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
