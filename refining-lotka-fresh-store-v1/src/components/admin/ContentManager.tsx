"use client";

import { useCallback, useEffect, useState } from "react";
import { Field, Notice, Panel, RowSkeleton, TextArea, TextInput, inputClass } from "@/components/admin/ui";
import { api } from "@/lib/client";
import type { ContentBlock } from "@/lib/types";

const BLOCK_META: Record<string, { title: string; hint: string }> = {
  hero: { title: "بنر اصلی", hint: "عنوان، توضیح، دکمه‌ها و برچسب‌های تصویر اصلی" },
  about: { title: "دربارهٔ لوتکا", hint: "متن معرفی و آمار بخش «درباره»" },
  delivery: { title: "نوار ارسال", hint: "بنر تیرهٔ تحویل و متن آن" },
  kitchen: { title: "آشپزخانه", hint: "بنر سفارش سفارشی" },
  gallery: { title: "گالری سه‌قدمی", hint: "سه تصویر و زیرنویس‌های آن‌ها" },
  testimonials: { title: "نظر مشتریان", hint: "لیست نظرها در فیلد items (JSON)" },
  faq: { title: "پرسش‌های پرتکرار", hint: "لیست پرسش‌ها در فیلد items (JSON)" },
};

const LIST_KEYS = ["testimonials", "faq"];

export function ContentManager() {
  const [content, setContent] = useState<Record<string, ContentBlock> | null>(null);
  const [selected, setSelected] = useState<string>("hero");
  const [draft, setDraft] = useState<ContentBlock | null>(null);
  const [metaText, setMetaText] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await api<{ content: Record<string, ContentBlock> }>("/api/admin/content");
      setContent(res.content);
    } catch (err) {
      setContent({});
      setError(err instanceof Error ? err.message : "محتوا بارگذاری نشد.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, attempt]);

  useEffect(() => {
    if (!content) return;
    const block = content[selected];
    if (!block) return;
    setDraft(block);
    setMetaText(JSON.stringify(block.meta ?? {}, null, 2));
  }, [content, selected]);

  const upload = async (file: File) => {
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("alt", draft?.title ?? "");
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
      let meta: Record<string, string> = {};
      if (metaText.trim()) {
        const parsed = JSON.parse(metaText) as unknown;
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
          throw new Error("فیلد meta باید یک شیء JSON باشد.");
        }
        meta = Object.fromEntries(
          Object.entries(parsed as Record<string, unknown>).map(([k, v]) => [
            k,
            typeof v === "string" ? v : JSON.stringify(v),
          ]),
        );
      }
      await api("/api/admin/content", {
        method: "PUT",
        body: JSON.stringify({ ...draft, meta }),
      });
      setNotice(`بخش «${BLOCK_META[draft.key]?.title ?? draft.key}» ذخیره شد.`);
      setAttempt((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  const keys = Object.keys(content ?? {});

  return (
    <div className="space-y-5">
      <Notice tone="ok">{notice}</Notice>
      <Notice tone="error">{error}</Notice>

      {!content ? (
        <RowSkeleton rows={4} />
      ) : keys.length === 0 ? (
        <Panel title="محتوایی ثبت نشده">هنوز بخشی برای ویرایش وجود ندارد.</Panel>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[15rem_1fr]">
          <nav aria-label="بخش‌های محتوا" className="rounded-2xl border border-line bg-paper p-2">
            <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
              {keys.map((key) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setSelected(key)}
                    className={`w-full rounded-xl px-3 py-2.5 text-right text-[0.88rem] transition ${
                      selected === key
                        ? "bg-deep font-bold text-ice"
                        : "text-ink-soft hover:bg-ice-deep hover:text-ink"
                    }`}
                  >
                    <span className="block truncate">
                      {BLOCK_META[key]?.title ?? key}
                    </span>
                    <span dir="ltr" className="block truncate text-left text-[0.68rem] opacity-70">
                      {key}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {draft ? (
            <Panel
              title={BLOCK_META[draft.key]?.title ?? draft.key}
              description={BLOCK_META[draft.key]?.hint}
            >
              <div className="grid gap-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="عنوان">
                    <TextInput
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    />
                  </Field>
                  <Field label="زیرعنوان">
                    <TextInput
                      value={draft.subtitle}
                      onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                    />
                  </Field>
                </div>

                <Field label="متن اصلی">
                  <TextArea
                    rows={5}
                    value={draft.body}
                    onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                  />
                </Field>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="پیوند دکمه">
                    <TextInput
                      dir="ltr"
                      value={draft.link}
                      onChange={(e) => setDraft({ ...draft, link: e.target.value })}
                      className="text-left"
                      placeholder="/products"
                    />
                  </Field>
                  <Field label="تصویر بخش">
                    <div className="flex gap-2">
                      <TextInput
                        dir="ltr"
                        value={draft.image}
                        onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                        className="text-left"
                      />
                      <label className="shrink-0 cursor-pointer rounded-lg border border-deep px-3 py-2.5 text-[0.8rem] font-bold text-deep transition hover:bg-deep hover:text-ice">
                        بارگذاری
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
                </div>

                {draft.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={draft.image} alt="" className="h-40 w-full rounded-lg object-cover" />
                ) : null}

                <Field
                  label="تنظیمات اضافی (JSON)"
                  hint="کلیدهای کوچک متنی مانند cta، place، image1 … یا آرایهٔ items برای لیست‌ها"
                >
                  <TextArea
                    rows={LIST_KEYS.includes(draft.key) ? 12 : 7}
                    dir="ltr"
                    value={metaText}
                    onChange={(e) => setMetaText(e.target.value)}
                    className="font-mono text-left text-[0.78rem]"
                    spellCheck={false}
                  />
                </Field>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={save}
                  disabled={busy}
                  className="rounded-full bg-deep px-7 py-3 text-sm font-bold text-ice transition hover:bg-ink disabled:opacity-60"
                >
                  {busy ? "در حال ذخیره…" : "ذخیرهٔ بخش"}
                </button>
              </div>
            </Panel>
          ) : (
            <Panel title="بخشی انتخاب نشده">از فهرست کنار، یک بخش را برای ویرایش انتخاب کنید.</Panel>
          )}
        </div>
      )}
    </div>
  );
}
