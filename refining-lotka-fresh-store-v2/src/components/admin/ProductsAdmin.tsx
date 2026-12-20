import { saveCatalog, removeCatalog, listCategories, listProducts } from "@/lib/content";
import { uploadPhoto } from "@/lib/entities";
import { photo } from "@/lib/images";

import { useCallback, useEffect, useState } from "react";
import {
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminHeader, attempt, EmptyState, Field, Notice, Toggle } from "./ui";
import { useDialog } from "@/lib/useDialog";
import type { CategoryRow, ProductRow } from "@/lib/content";
import { faThousands } from "@/lib/format";

const BLANK: ProductRow = {
  id: "",
  name: "",
  description: "",
  categoryId: "",
  price: 0,
  unit: "کیلوگرم",
  stock: 0,
  origin: "",
  tags: [],
  image: "",
  gallery: [],
  featured: false,
  visible: true,
  rating: 48,
  reviewCount: 0,
  sortOrder: 0,
  recordId: "",
} as ProductRow;

export default function ProductsAdmin() {
  const [rows, setRows] = useState<ProductRow[] | null>(null);
  const [cats, setCats] = useState<CategoryRow[]>([]);
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const [p, c] = await Promise.all([
      attempt(listProducts()),
      attempt(listCategories()),
    ]);
    if (!p.ok) {
      setError(p.error);
      setRows([]);
    } else setRows(p.data);
    if (c.ok) setCats(c.data);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(""), 3200);
  };

  const toggle = async (row: ProductRow, patch: Partial<ProductRow>) => {
    const res = await attempt(saveCatalog("product", { ...row, ...patch }));
    if (!res.ok) setError(res.error);
    else {
      setRows((prev) => prev?.map((r) => (r.id === row.id ? { ...r, ...patch } : r)) ?? prev);
      flash("ذخیره شد");
    }
  };

  const remove = async (row: ProductRow) => {
    if (!window.confirm(`محصول «${row.name}» حذف شود؟`)) return;
    const res = await attempt(removeCatalog("product", row.recordId));
    if (!res.ok) setError(res.error);
    else {
      setRows((prev) => prev?.filter((r) => r.id !== row.id) ?? prev);
      flash("حذف شد");
    }
  };

  const save = async (draft: ProductRow) => {
    setSaving(true);
    setError("");
    const isNew = !draft.recordId;
    const res = await attempt(saveCatalog("product", draft));
    setSaving(false);
    if (!res.ok) {
      setError(res.error);
      return false;
    }
    setEditing(null);
    flash(isNew ? "محصول اضافه شد" : "محصول به‌روزرسانی شد");
    await load();
    return true;
  };

  const filtered = (rows ?? []).filter(
    (r) =>
      !q.trim() ||
      r.name.includes(q) ||
      r.id.includes(q) ||
      r.origin.includes(q) ||
      r.tags.some((t) => t.includes(q)),
  );

  return (
    <>
      <AdminHeader
        eyebrow="کاتالوگ"
        title="محصولات"
        description="هر تغییری که ذخیره کنید بلافاصله در پیشخوان عمومی دیده می‌شود."
        actions={
          <button
            type="button"
            className="btn-solid"
            onClick={() => setEditing({ ...BLANK, categoryId: cats[0]?.id ?? "" })}
            disabled={!cats.length}
          >
            <Plus size={17} /> محصول جدید
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute inset-y-0 right-3 my-auto text-ink-faint"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو در نام، خاستگاه یا برچسب…"
            aria-label="جستجوی محصول"
            className="field pr-9"
          />
        </div>
        <span className="text-xs text-ink-faint">
          {rows ? `${filtered.length} از ${rows.length} ردیف` : "…"}
        </span>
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

      {rows === null ? (
        <div className="grid gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse border border-kraft-line bg-kraft/60" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title={q ? "چیزی پیدا نشد" : "هنوز محصولی ثبت نشده"}
          body={
            q
              ? "عبارت جستجو را کوتاه‌تر کنید."
              : "اولین محصول را اضافه کنید تا در پیشخوان عمومی نمایش داده شود."
          }
          action={
            !q && (
              <button
                type="button"
                className="btn-solid"
                onClick={() => setEditing({ ...BLANK, categoryId: cats[0]?.id ?? "" })}
                disabled={!cats.length}
              >
                <Plus size={17} /> محصول جدید
              </button>
            )
          }
        />
      ) : (
        <div
          tabIndex={0}
          role="region"
          aria-label="جدول محصولات؛ برای دیدن همهٔ ستون‌ها به‌صورت افقی پیمایش کنید"
          className="overflow-x-auto border border-kraft-line bg-paper"
        >
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b-2 border-pine bg-kraft/70 text-right">
                <th className="px-4 py-3 font-bold text-pine">محصول</th>
                <th className="px-4 py-3 font-bold text-pine">دسته</th>
                <th className="px-4 py-3 font-bold text-pine">قیمت</th>
                <th className="px-4 py-3 font-bold text-pine">موجودی</th>
                <th className="px-4 py-3 font-bold text-pine">وضعیت</th>
                <th className="px-4 py-3 font-bold text-pine">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-b border-kraft-line last:border-0 hover:bg-kraft/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={photo(r.image || "lotka:counter")}
                        alt=""
                        className="h-11 w-11 shrink-0 border border-kraft-line object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-bold text-pine">{r.name}</p>
                        <p className="num truncate text-[0.72rem] text-ink-faint" dir="ltr">
                          {r.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-soft">
                    {cats.find((c) => c.id === r.categoryId)?.name ?? "—"}
                  </td>
                  <td className="num px-4 py-3 font-bold text-persimmon-deep">
                    {faThousands(r.price)}
                  </td>
                  <td
                    className={`num px-4 py-3 ${
                      r.stock <= 0 ? "text-danger" : r.stock < 10 ? "text-persimmon-deep" : "text-ink-soft"
                    }`}
                  >
                    {r.stock}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggle(r, { visible: !r.visible })}
                        className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[0.7rem] font-bold ${
                          r.visible
                            ? "border-pine bg-pine text-kraft"
                            : "border-kraft-line text-ink-faint"
                        }`}
                      >
                        {r.visible ? <Eye size={12} /> : <EyeOff size={12} />}
                        {r.visible ? "نمایش" : "پنهان"}
                      </button>
                      {r.featured && (
                        <span className="inline-flex items-center border border-persimmon px-2 py-0.5 text-[0.7rem] font-bold text-persimmon-deep">
                          ویژه
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        aria-label={`ویرایش ${r.name}`}
                        onClick={() => setEditing(r)}
                        className="grid h-11 w-11 place-items-center border border-kraft-line text-pine hover:bg-pine hover:text-kraft"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        aria-label={`حذف ${r.name}`}
                        onClick={() => remove(r)}
                        className="grid h-11 w-11 place-items-center border border-kraft-line text-danger hover:bg-danger hover:text-white"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <ProductDialog
          draft={editing}
          cats={cats}
          saving={saving}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
    </>
  );
}

function ProductDialog({
  draft,
  cats,
  saving,
  onClose,
  onSave,
}: {
  draft: ProductRow;
  cats: CategoryRow[];
  saving: boolean;
  onClose: () => void;
  onSave: (d: ProductRow) => Promise<boolean>;
}) {
  const panelRef = useDialog<HTMLDivElement>(true, onClose);
  const [form, setForm] = useState<ProductRow>(draft);
  const [err, setErr] = useState("");
  const [uploading, setUploading] = useState(false);
  const set = <K extends keyof ProductRow>(k: K, v: ProductRow[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const upload = async (file: File, target: "image" | "gallery") => {
    setUploading(true);
    setErr("");
    try {
      const url = await uploadPhoto(file);
      if (target === "image") set("image", url);
      else set("gallery", [...form.gallery, url]);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "آپلود ناموفق بود");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.id.trim()) return setErr("شناسه (slug) الزامی است");
    if (!form.name.trim()) return setErr("نام محصول الزامی است");
    if (!form.categoryId) return setErr("دسته را انتخاب کنید");
    setErr("");
    const ok = await onSave(form);
    if (!ok) setErr("ذخیره انجام نشد — پیام خطا را ببینید");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain bg-pine/50 p-3 backdrop-blur-[2px] sm:p-6">
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={draft.name ? `ویرایش ${draft.name}` : "محصول جدید"} className="paper-grain relative my-6 w-full max-w-3xl border-4 border-pine bg-paper shadow-2xl">
        <div className="flex items-center justify-between border-b-4 border-pine bg-pine px-5 py-3.5 text-kraft">
          <h2 className="font-display text-lg text-white">
            {draft.name ? `ویرایش «${draft.name}»` : "محصول جدید"}
          </h2>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="بستن"
            className="grid h-11 w-11 shrink-0 place-items-center border border-kraft/40 hover:bg-kraft/15"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit} className="grid max-h-[75dvh] gap-4 overflow-y-auto p-5 sm:grid-cols-2">
          <Field label="شناسه (slug) *" hint="حروف انگلیسی، بدون فاصله">
            <input
              readOnly={Boolean(form.recordId)}
              value={form.id}
              onChange={(e) => set("id", e.target.value)}
              dir="ltr"
              className="field num"
              placeholder="chicken-breast"
            />
          </Field>
          <Field label="نام محصول *">
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="field"
            />
          </Field>
          <Field label="دسته‌بندی *" span>
            <select
              value={form.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
              className="field cursor-pointer"
            >
              <option value="">— انتخاب —</option>
              {cats.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="توضیحات" span>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={4}
              className="field resize-y"
            />
          </Field>
          <Field label="قیمت (تومان)">
            <input
              type="number"
              inputMode="decimal"
              min={0}
              value={form.price}
              onChange={(e) => set("price", Number(e.target.value))}
              className="field num"
              dir="ltr"
            />
          </Field>
          <Field label="واحد فروش">
            <input
              value={form.unit}
              onChange={(e) => set("unit", e.target.value)}
              className="field"
            />
          </Field>
          <Field label="موجودی">
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={form.stock}
              onChange={(e) => set("stock", Number(e.target.value))}
              className="field num"
              dir="ltr"
            />
          </Field>
          <Field label="خاستگاه">
            <input
              value={form.origin}
              onChange={(e) => set("origin", e.target.value)}
              className="field"
            />
          </Field>
          <Field label="برچسب‌ها" hint="با کاما جدا کنید" span>
            <input
              value={form.tags.join("، ")}
              onChange={(e) =>
                set(
                  "tags",
                  e.target.value
                    .split(/[,،]/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                )
              }
              className="field"
            />
          </Field>

          <Field label="تصویر اصلی" span>
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-20 w-28 shrink-0 border border-kraft-line bg-kraft-deep">
                <img
                  src={photo(form.image || "lotka:counter")}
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
                  onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "image")}
                />
              </label>
              <input
                value={form.image}
                onChange={(e) => set("image", e.target.value)}
                placeholder="کلید تصویر یا نشانی اینترنتی"
                dir="ltr"
                className="field min-w-[220px] flex-1"
              />
            </div>
          </Field>

          <Field label="تصاویر گالری" hint="هر ردیف یک آدرس" span>
            <div className="grid gap-2">
              {form.gallery.map((g, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    value={g}
                    dir="ltr"
                    onChange={(e) =>
                      set(
                        "gallery",
                        form.gallery.map((v, j) => (j === i ? e.target.value : v)),
                      )
                    }
                    className="field flex-1"
                  />
                  <button
                    type="button"
                    aria-label="حذف تصویر"
                    onClick={() => set("gallery", form.gallery.filter((_, j) => j !== i))}
                    className="grid h-11 w-11 shrink-0 place-items-center border border-kraft-line text-danger hover:bg-danger hover:text-white"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
              <label className="btn-outline w-fit cursor-pointer">
                <Plus size={15} /> افزودن تصویر
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "gallery")}
                />
              </label>
            </div>
          </Field>

          <Field label="ترتیب نمایش">
            <input
              type="number"
              inputMode="numeric"
              value={form.sortOrder}
              onChange={(e) => set("sortOrder", Number(e.target.value))}
              className="field num"
              dir="ltr"
            />
          </Field>
          <Field label="امتیاز (۰ تا ۵۰)">
            <input
              type="number"
              inputMode="decimal"
              min={0}
              max={50}
              value={form.rating}
              onChange={(e) => set("rating", Number(e.target.value))}
              className="field num"
              dir="ltr"
            />
          </Field>

          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <Toggle label="نمایش در سایت" checked={form.visible} onChange={(v) => set("visible", v)} />
            <Toggle label="محصول ویژه" checked={form.featured} onChange={(v) => set("featured", v)} />
          </div>

          {err && (
            <div className="sm:col-span-2">
              <Notice kind="error">{err}</Notice>
            </div>
          )}

          <div className="flex flex-wrap gap-3 border-t border-kraft-line pt-4 sm:col-span-2">
            <button type="submit" disabled={saving} className="btn-solid">
              {saving ? <Loader2 size={17} className="animate-spin" /> : null}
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
