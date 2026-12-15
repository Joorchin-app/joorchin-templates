"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Badge,
  EmptyRow,
  Field,
  Notice,
  Panel,
  RowSkeleton,
  TextArea,
  TextInput,
  Toggle,
  inputClass,
} from "@/components/admin/ui";
import { api } from "@/lib/client";
import { faInt, faNum } from "@/lib/format";
import type { Category, Product, Variant } from "@/lib/types";

const EMPTY: Product = {
  slug: "",
  name: "",
  categorySlug: "",
  description: "",
  image: "",
  priceToman: 0,
  unit: "کیلوگرم",
  variants: [],
  stock: 0,
  origin: "",
  tags: [],
  rating: 50,
  reviewCount: 0,
  featured: false,
  active: true,
  sortOrder: 0,
};

function variantsToText(variants: Variant[]): string {
  return variants.map((v) => `${v.label}|${v.mult}`).join("\n");
}

function textToVariants(text: string): Variant[] {
  return text
    .split("\n")
    .map((line) => {
      const [label, mult] = line.split("|");
      if (!label?.trim()) return null;
      const parsed = Number((mult ?? "1").replace(",", "."));
      return { label: label.trim(), mult: Number.isFinite(parsed) && parsed > 0 ? parsed : 1 };
    })
    .filter((v): v is Variant => v !== null);
}

export function ProductManager() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState<Product | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(async () => {
    setError("");
    try {
      const [p, c] = await Promise.all([
        api<{ products: Product[] }>("/api/admin/products"),
        api<{ categories: Category[] }>("/api/admin/categories"),
      ]);
      setProducts(p.products);
      setCategories(c.categories);
    } catch (err) {
      setProducts([]);
      setError(err instanceof Error ? err.message : "محصولات بارگذاری نشدند.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, attempt]);

  const upload = async (file: File) => {
    setUploading(true);
    setNotice("");
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("alt", draft?.name ?? "");
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "بارگذاری ناموفق بود.");
      setDraft((d) => (d ? { ...d, image: data.url ?? d.image } : d));
      setNotice("تصویر بارگذاری شد.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "بارگذاری ناموفق بود.");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!draft) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const isNew = !draft.id;
      await api(isNew ? "/api/admin/products" : `/api/admin/products/${draft.id}`, {
        method: isNew ? "POST" : "PUT",
        body: JSON.stringify(draft),
      });
      setNotice(isNew ? "محصول تازه ساخته شد." : "محصول به‌روزرسانی شد.");
      setDraft(null);
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (product: Product) => {
    if (!window.confirm(`«${product.name}» حذف شود؟ این عمل برگشت‌پذیر نیست.`)) return;
    setBusy(true);
    setError("");
    try {
      await api(`/api/admin/products/${product.id}`, { method: "DELETE" });
      setNotice("محصول حذف شد.");
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  const filtered = (products ?? []).filter(
    (p) =>
      !q.trim() ||
      p.name.includes(q) ||
      p.slug.includes(q.toLowerCase()) ||
      p.description.includes(q),
  );

  return (
    <div className="space-y-5">
      <Notice tone="ok">{notice}</Notice>
      <Notice tone="error">{error}</Notice>

      {draft ? (
        <Panel
          title={draft.id ? `ویرایش «${draft.name}»` : "محصول تازه"}
          description="هر تغییری که ذخیره کنید بلافاصله روی سایت فروشگاه دیده می‌شود."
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
            <Field label="نام محصول" required>
              <TextInput
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </Field>
            <Field label="اسلاگ (انگلیسی)" required hint="برای نشانی صفحه، مانند caspian-whitefish">
              <TextInput
                dir="ltr"
                value={draft.slug}
                onChange={(e) =>
                  setDraft({ ...draft, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })
                }
                className="text-left"
              />
            </Field>

            <Field label="دسته‌بندی">
              <select
                value={draft.categorySlug}
                onChange={(e) => setDraft({ ...draft, categorySlug: e.target.value })}
                className={inputClass}
              >
                <option value="">— بدون دسته —</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="واحد فروش">
              <TextInput
                value={draft.unit}
                onChange={(e) => setDraft({ ...draft, unit: e.target.value })}
              />
            </Field>

            <Field label="قیمت (تومان)" required>
              <TextInput
                type="number"
                min={0}
                value={draft.priceToman}
                onChange={(e) => setDraft({ ...draft, priceToman: Number(e.target.value) })}
                className={`${inputClass} num`}
              />
            </Field>
            <Field label="موجودی">
              <TextInput
                type="number"
                min={0}
                value={draft.stock}
                onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}
                className={`${inputClass} num`}
              />
            </Field>

            <Field label="مبدأ / خاستگاه">
              <TextInput
                value={draft.origin}
                onChange={(e) => setDraft({ ...draft, origin: e.target.value })}
              />
            </Field>
            <Field label="برچسب‌ها" hint="با ویرگول جدا کنید">
              <TextInput
                value={draft.tags.join("، ")}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    tags: e.target.value
                      .split(/[,،]/)
                      .map((t) => t.trim())
                      .filter(Boolean),
                  })
                }
              />
            </Field>

            <div className="md:col-span-2">
              <Field label="توضیحات">
                <TextArea
                  rows={4}
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                />
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field
                label="اندازه‌ها و گزینه‌ها"
                hint="هر خط: برچسب|ضریب قیمت — مثلاً یک کیلو|1"
              >
                <TextArea
                  rows={4}
                  dir="ltr"
                  value={variantsToText(draft.variants)}
                  onChange={(e) => setDraft({ ...draft, variants: textToVariants(e.target.value) })}
                  className="text-left"
                />
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field label="تصویر محصول" hint="آدرس تصویر یا بارگذاری فایل جدید">
                <div className="flex flex-wrap items-center gap-3">
                  <TextInput
                    dir="ltr"
                    value={draft.image}
                    onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                    className="text-left"
                    placeholder="/images/… یا https://…"
                  />
                  <label className="shrink-0 cursor-pointer rounded-lg border border-deep px-4 py-2.5 text-[0.82rem] font-bold text-deep transition hover:bg-deep hover:text-ice">
                    {uploading ? "در حال بارگذاری…" : "بارگذاری تصویر"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploading}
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
                <img
                  src={draft.image}
                  alt=""
                  className="mt-3 h-28 w-28 rounded-lg object-cover"
                />
              ) : null}
            </div>

            <div className="flex flex-wrap gap-6 md:col-span-2">
              <Toggle
                checked={draft.active}
                onChange={(v) => setDraft({ ...draft, active: v })}
                label="نمایش در سایت"
              />
              <Toggle
                checked={draft.featured}
                onChange={(v) => setDraft({ ...draft, featured: v })}
                label="محصول ویژه"
              />
            </div>

            <Field label="ترتیب نمایش" hint="عدد کوچک‌تر اول نمایش داده می‌شود">
              <TextInput
                type="number"
                value={draft.sortOrder}
                onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })}
                className={`${inputClass} num`}
              />
            </Field>
          </div>

          <div className="mt-5 flex gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={save}
              disabled={busy || !draft.name || !draft.slug}
              className="rounded-full bg-deep px-7 py-3 text-sm font-bold text-ice transition hover:bg-ink disabled:opacity-60"
            >
              {busy ? "در حال ذخیره…" : "ذخیرهٔ محصول"}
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
          title={`محصولات (${faNum(products?.length ?? 0)})`}
          description="نام، قیمت، موجودی، تصویر و وضعیت نمایش را مدیریت کنید."
          actions={
            <>
              <TextInput
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="جست‌وجو…"
                className="w-40 py-2"
              />
              <button
                type="button"
                onClick={() => setDraft({ ...EMPTY })}
                className="rounded-full bg-deep px-5 py-2.5 text-[0.85rem] font-bold text-ice transition hover:bg-ink"
              >
                + محصول تازه
              </button>
            </>
          }
        >
          {products === null ? (
            <RowSkeleton />
          ) : filtered.length === 0 ? (
            <EmptyRow>محصولی پیدا نشد.</EmptyRow>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[46rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-right text-[0.75rem] text-ink-soft">
                    <th className="py-2 pl-3 font-medium">محصول</th>
                    <th className="py-2 pl-3 font-medium">دسته</th>
                    <th className="py-2 pl-3 font-medium">قیمت</th>
                    <th className="py-2 pl-3 font-medium">موجودی</th>
                    <th className="py-2 pl-3 font-medium">وضعیت</th>
                    <th className="py-2 font-medium" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={String(p.id ?? p.slug)} className="border-b border-line/70">
                      <td className="py-3 pl-3">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.image}
                            alt=""
                            className="h-11 w-11 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-heading font-bold">{p.name}</p>
                            <p dir="ltr" className="truncate text-left text-[0.72rem] text-ink-soft">
                              {p.slug}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pl-3 text-ink-soft">
                        {categories.find((c) => c.slug === p.categorySlug)?.name ?? "—"}
                      </td>
                      <td className="num py-3 pl-3">{faInt(p.priceToman)}</td>
                      <td className="num py-3 pl-3">{faNum(p.stock)}</td>
                      <td className="py-3 pl-3">
                        <span className="flex flex-wrap gap-1">
                          <Badge tone={p.active ? "green" : "clay"}>
                            {p.active ? "نمایش" : "پنهان"}
                          </Badge>
                          {p.featured ? <Badge tone="neutral">ویژه</Badge> : null}
                        </span>
                      </td>
                      <td className="py-3 text-left">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setDraft(p)}
                            className="rounded-full border border-line px-3 py-1.5 text-[0.78rem] transition hover:border-deep hover:text-deep"
                          >
                            ویرایش
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(p)}
                            disabled={busy}
                            className="rounded-full border border-line px-3 py-1.5 text-[0.78rem] text-clay transition hover:border-clay disabled:opacity-50"
                          >
                            حذف
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      )}
    </div>
  );
}
