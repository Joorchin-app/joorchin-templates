"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { AdminHeader, api, EmptyState, Field, Notice, post, put, Toggle } from "./ui";
import type { CategoryRow } from "@/lib/content";

const BLANK: CategoryRow = {
  id: "",
  name: "",
  tagline: "",
  description: "",
  image: "",
  hue: "#17564A",
  sortOrder: 0,
  visible: true,
  updatedAt: new Date(),
} as CategoryRow;

export default function CategoriesAdmin() {
  const [rows, setRows] = useState<CategoryRow[] | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<CategoryRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await api<CategoryRow[]>("/api/admin/categories");
    if (!res.ok) {
      setError(res.error);
      setRows([]);
    } else setRows(res.data);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const flash = (m: string) => {
    setNotice(m);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const toggle = async (row: CategoryRow) => {
    const res = await api(
      `/api/admin/categories/${row.id}`,
      put({ ...row, visible: !row.visible }),
    );
    if (!res.ok) setError(res.error);
    else {
      setRows((p) => p?.map((r) => (r.id === row.id ? { ...r, visible: !r.visible } : r)) ?? p);
      flash("ذخیره شد");
    }
  };

  const remove = async (row: CategoryRow) => {
    if (!window.confirm(`دستهٔ «${row.name}» حذف شود؟ محصولات آن بی‌دسته می‌شوند.`)) return;
    const res = await api(`/api/admin/categories/${row.id}`, { method: "DELETE" });
    if (!res.ok) setError(res.error);
    else {
      setRows((p) => p?.filter((r) => r.id !== row.id) ?? p);
      flash("حذف شد");
    }
  };

  const save = async (draft: CategoryRow) => {
    setSaving(true);
    setError("");
    const isNew = !rows?.some((r) => r.id === draft.id);
    const res = await api(
      isNew ? "/api/admin/categories" : `/api/admin/categories/${draft.id}`,
      isNew ? post(draft) : put(draft),
    );
    setSaving(false);
    if (!res.ok) {
      setError(res.error);
      return false;
    }
    setEditing(null);
    flash(isNew ? "دسته اضافه شد" : "دسته به‌روزرسانی شد");
    await load();
    return true;
  };

  return (
    <>
      <AdminHeader
        eyebrow="پیشخوان"
        title="دسته‌بندی‌ها"
        description="نام، توضیح و تصویر هر دسته در پیشخوان عمومی و فیلترهای فروشگاه استفاده می‌شود."
        actions={
          <button type="button" className="btn-solid" onClick={() => setEditing({ ...BLANK })}>
            <Plus size={17} /> دستهٔ جدید
          </button>
        }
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

      {rows === null ? (
        <div className="grid gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse border border-kraft-line bg-kraft/60" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <EmptyState
          title="هیچ دسته‌ای ثبت نشده"
          body="برای شروع، دسته‌های پیشخوان را بسازید."
          action={
            <button type="button" className="btn-solid" onClick={() => setEditing({ ...BLANK })}>
              <Plus size={17} /> دستهٔ جدید
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((c) => (
            <article key={c.id} className="flex flex-col border border-kraft-line bg-paper">
              <div className="relative aspect-[3/2] overflow-hidden bg-kraft-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image || "/images/source-image-unavailable.png"}
                  alt=""
                  className={`h-full w-full object-cover ${c.visible ? "" : "opacity-50 grayscale"}`}
                />
                <span className="absolute right-0 top-0 h-1.5 w-20" style={{ background: c.hue }} />
                {!c.visible && (
                  <span className="absolute inset-x-0 top-3 mx-auto w-fit border-2 border-pine bg-kraft px-3 py-1 text-[0.7rem] font-black text-pine">
                    پنهان
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-display text-lg text-pine">{c.name}</h2>
                  <span className="num text-xs text-sage">{c.sortOrder}</span>
                </div>
                <p className="num mt-1 text-[0.7rem] text-ink-faint" dir="ltr">
                  {c.id}
                </p>
                <p className="mt-2 line-clamp-2 flex-1 text-[0.85rem] leading-6 text-ink-soft">
                  {c.tagline || c.description}
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-kraft-line pt-3">
                  <button
                    type="button"
                    onClick={() => setEditing(c)}
                    className="btn-outline flex-1 !py-1.5 text-xs"
                  >
                    <Pencil size={14} /> ویرایش
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(c)}
                    aria-label="تغییر نمایش"
                    className="grid h-9 w-9 place-items-center border-2 border-pine text-pine hover:bg-pine hover:text-kraft"
                  >
                    {c.visible ? (
                      <span className="text-[0.65rem] font-black">ON</span>
                    ) : (
                      <span className="text-[0.65rem] font-black">OFF</span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(c)}
                    aria-label={`حذف ${c.name}`}
                    className="grid h-9 w-9 place-items-center border-2 border-kraft-line text-danger hover:bg-danger hover:text-white"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing && (
        <CategoryDialog
          draft={editing}
          saving={saving}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
    </>
  );
}

function CategoryDialog({
  draft,
  saving,
  onClose,
  onSave,
}: {
  draft: CategoryRow;
  saving: boolean;
  onClose: () => void;
  onSave: (d: CategoryRow) => Promise<boolean>;
}) {
  const [form, setForm] = useState<CategoryRow>(draft);
  const [err, setErr] = useState("");
  const [uploading, setUploading] = useState(false);
  const set = <K extends keyof CategoryRow>(k: K, v: CategoryRow[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const upload = async (file: File) => {
    setUploading(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = (await res.json()) as { ok: boolean; url?: string; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "آپلود ناموفق بود");
      set("image", json.url!);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "آپلود ناموفق بود");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.id.trim()) return setErr("شناسه (slug) الزامی است");
    if (!form.name.trim()) return setErr("نام دسته الزامی است");
    setErr("");
    const ok = await onSave(form);
    if (!ok) setErr("ذخیره انجام نشد — پیام خطا را ببینید");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-pine/50 p-3 backdrop-blur-[2px] sm:p-6">
      <div className="paper-grain relative my-6 w-full max-w-2xl border-4 border-pine bg-paper shadow-2xl">
        <div className="flex items-center justify-between border-b-4 border-pine bg-pine px-5 py-3.5">
          <h2 className="font-display text-lg text-white">
            {draft.name ? `ویرایش «${draft.name}»` : "دستهٔ جدید"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="grid h-9 w-9 place-items-center border border-kraft/40 text-kraft hover:bg-kraft/15"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit} className="grid max-h-[75vh] gap-4 overflow-y-auto p-5 sm:grid-cols-2">
          <Field label="شناسه (slug) *" hint="حروف انگلیسی، بدون فاصله">
            <input
              value={form.id}
              onChange={(e) => set("id", e.target.value)}
              dir="ltr"
              className="field num"
              placeholder="poultry"
            />
          </Field>
          <Field label="نام دسته *">
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="field"
            />
          </Field>
          <Field label="شعار کوتاه" span>
            <input
              value={form.tagline}
              onChange={(e) => set("tagline", e.target.value)}
              className="field"
            />
          </Field>
          <Field label="توضیحات" span>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              className="field resize-y"
            />
          </Field>
          <Field label="رنگ نشانه">
            <input
              type="color"
              value={form.hue}
              onChange={(e) => set("hue", e.target.value)}
              className="h-11 w-full cursor-pointer border border-kraft-line bg-paper p-1"
            />
          </Field>
          <Field label="ترتیب نمایش">
            <input
              type="number"
              value={form.sortOrder}
              onChange={(e) => set("sortOrder", Number(e.target.value))}
              className="field num"
              dir="ltr"
            />
          </Field>
          <Field label="تصویر" span>
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-20 w-28 shrink-0 border border-kraft-line bg-kraft-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.image || "/images/source-image-unavailable.png"}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <label className="btn-outline cursor-pointer">
                {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                انتخاب تصویر
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
                />
              </label>
              <input
                value={form.image}
                onChange={(e) => set("image", e.target.value)}
                placeholder="/images/…"
                dir="ltr"
                className="field min-w-[200px] flex-1"
              />
            </div>
          </Field>

          <div className="sm:col-span-2">
            <Toggle
              label="نمایش در سایت"
              checked={form.visible}
              onChange={(v) => set("visible", v)}
            />
          </div>

          {err && (
            <div className="sm:col-span-2">
              <Notice kind="error">{err}</Notice>
            </div>
          )}

          <div className="flex gap-3 border-t border-kraft-line pt-4 sm:col-span-2">
            <button type="submit" disabled={saving} className="btn-solid">
              {saving && <Loader2 size={17} className="animate-spin" />}
              ذخیره
            </button>
            <button type="button" onClick={onClose} className="btn-outline">
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
