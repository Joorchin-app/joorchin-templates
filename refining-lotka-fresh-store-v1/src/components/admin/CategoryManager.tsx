"use client";

import { useCallback, useEffect, useState } from "react";
import {
  EmptyRow,
  Field,
  Notice,
  Panel,
  RowSkeleton,
  TextInput,
  Toggle,
  inputClass,
} from "@/components/admin/ui";
import { api } from "@/lib/client";
import { faNum } from "@/lib/format";
import type { Category } from "@/lib/types";

const EMPTY: Category = {
  slug: "",
  name: "",
  tagline: "",
  image: "",
  hue: "#4c7a7a",
  sortOrder: 0,
  active: true,
};

const HUES = ["#17564A", "#7A2E24", "#1E5F7A", "#C75B39", "#4B5D67", "#4c7a7a"];

export function CategoryManager() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [draft, setDraft] = useState<Category | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await api<{ categories: Category[] }>("/api/admin/categories");
      setCategories(res.categories);
    } catch (err) {
      setCategories([]);
      setError(err instanceof Error ? err.message : "دسته‌بندی‌ها بارگذاری نشدند.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, attempt]);

  const upload = async (file: File) => {
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("alt", draft?.name ?? "");
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "بارگذاری ناموفق بود.");
      setDraft((d) => (d ? { ...d, image: data.url ?? d.image } : d));
    } catch (err) {
      setError(err instanceof Error ? err.message : "بارگذاری ناموفق بود.");
    }
  };

  const save = async () => {
    if (!draft) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const isNew = !draft.id;
      await api(isNew ? "/api/admin/categories" : `/api/admin/categories/${draft.id}`, {
        method: isNew ? "POST" : "PUT",
        body: JSON.stringify(draft),
      });
      setNotice(isNew ? "دسته‌بندی ساخته شد." : "دسته‌بندی به‌روزرسانی شد.");
      setDraft(null);
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (category: Category) => {
    if (!window.confirm(`دستهٔ «${category.name}» حذف شود؟`)) return;
    setBusy(true);
    try {
      await api(`/api/admin/categories/${category.id}`, { method: "DELETE" });
      setNotice("دسته‌بندی حذف شد.");
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <Notice tone="ok">{notice}</Notice>
      <Notice tone="error">{error}</Notice>

      {draft ? (
        <Panel
          title={draft.id ? `ویرایش «${draft.name}»` : "دسته‌بندی تازه"}
          description="نام، توضیح کوتاه، تصویر و رنگ شناسهٔ دسته را ویرایش کنید."
          actions={
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="rounded-full border border-line px-4 py-2 text-[0.82rem] transition hover:border-deep"
            >
              انصراف
            </button>
          }
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="نام دسته" required>
              <TextInput
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </Field>
            <Field label="اسلاگ (انگلیسی)" required>
              <TextInput
                dir="ltr"
                value={draft.slug}
                onChange={(e) =>
                  setDraft({ ...draft, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })
                }
                className="text-left"
              />
            </Field>
            <div className="md:col-span-2">
              <Field label="توضیح کوتاه">
                <TextInput
                  value={draft.tagline}
                  onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                />
              </Field>
            </div>
            <div className="md:col-span-2">
              <Field label="تصویر دسته">
                <div className="flex flex-wrap items-center gap-3">
                  <TextInput
                    dir="ltr"
                    value={draft.image}
                    onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                    className="text-left"
                  />
                  <label className="shrink-0 cursor-pointer rounded-lg border border-deep px-4 py-2.5 text-[0.82rem] font-bold text-deep transition hover:bg-deep hover:text-ice">
                    بارگذاری تصویر
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void upload(file);
                      }}
                    />
                  </label>
                </div>
              </Field>
              {draft.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={draft.image} alt="" className="mt-3 h-24 w-32 rounded-lg object-cover" />
              ) : null}
            </div>

            <Field label="رنگ شناسه">
              <div className="flex flex-wrap gap-2">
                {HUES.map((hue) => (
                  <button
                    key={hue}
                    type="button"
                    onClick={() => setDraft({ ...draft, hue })}
                    aria-label={hue}
                    aria-pressed={draft.hue === hue}
                    className={`h-8 w-8 rounded-full border-2 transition ${
                      draft.hue === hue ? "border-ink" : "border-transparent"
                    }`}
                    style={{ backgroundColor: hue }}
                  />
                ))}
                <input
                  type="color"
                  value={draft.hue}
                  onChange={(e) => setDraft({ ...draft, hue: e.target.value })}
                  className="h-8 w-12 cursor-pointer rounded border border-line bg-transparent"
                  aria-label="رنگ دلخواه"
                />
              </div>
            </Field>

            <Field label="ترتیب نمایش">
              <TextInput
                type="number"
                value={draft.sortOrder}
                onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })}
                className={`${inputClass} num`}
              />
            </Field>

            <div className="md:col-span-2">
              <Toggle
                checked={draft.active}
                onChange={(v) => setDraft({ ...draft, active: v })}
                label="نمایش دسته در سایت"
              />
            </div>
          </div>

          <div className="mt-5 flex gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={save}
              disabled={busy || !draft.name || !draft.slug}
              className="rounded-full bg-deep px-7 py-3 text-sm font-bold text-ice transition hover:bg-ink disabled:opacity-60"
            >
              {busy ? "در حال ذخیره…" : "ذخیرهٔ دسته"}
            </button>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="rounded-full border border-line px-7 py-3 text-sm transition hover:border-deep"
            >
              انصراف
            </button>
          </div>
        </Panel>
      ) : (
        <Panel
          title={`دسته‌بندی‌ها (${faNum(categories?.length ?? 0)})`}
          description="دسته‌ها روی صفحهٔ اصلی و صفحهٔ محصولات نمایش داده می‌شوند."
          actions={
            <button
              type="button"
              onClick={() => setDraft({ ...EMPTY })}
              className="rounded-full bg-deep px-5 py-2.5 text-[0.85rem] font-bold text-ice transition hover:bg-ink"
            >
              + دسته تازه
            </button>
          }
        >
          {categories === null ? (
            <RowSkeleton rows={5} />
          ) : categories.length === 0 ? (
            <EmptyRow>دسته‌ای ثبت نشده است.</EmptyRow>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => (
                <li key={String(c.id ?? c.slug)} className="overflow-hidden rounded-xl border border-line">
                  <div className="aspect-[3/2] w-full bg-ice-deep">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: c.hue }}
                      />
                      <h3 className="font-heading font-bold">{c.name}</h3>
                      {!c.active ? (
                        <span className="rounded-full bg-clay/12 px-2 py-0.5 text-[0.7rem] text-clay">
                          پنهان
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[0.82rem] text-ink-soft">{c.tagline}</p>
                    <p dir="ltr" className="mt-2 text-left text-[0.72rem] text-crest">
                      /{c.slug}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setDraft(c)}
                        className="flex-1 rounded-full border border-line py-2 text-[0.8rem] transition hover:border-deep hover:text-deep"
                      >
                        ویرایش
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(c)}
                        disabled={busy}
                        className="rounded-full border border-line px-4 py-2 text-[0.8rem] text-clay transition hover:border-clay disabled:opacity-50"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      )}
    </div>
  );
}
