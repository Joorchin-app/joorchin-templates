import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { getClient } from "@/lib/joorchin-sdk";
import { img } from "@/site/shared";

async function uploadImageFile(file) {
  const client = await getClient();
  const res = await client.backoffice.media.uploadAsset(file, file.name);
  return res?.permalink || res?.url || res?.hostedName || "";
}

export function SingleImageField({ value, onChange, locale }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const isFa = locale === "fa";

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await uploadImageFile(file);
      if (url) onChange(url);
    } catch (err) {
      setError(err?.message || (isFa ? "خطا در آپلود تصویر" : "Image upload failed"));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
          {value ? (
            <img src={img(value)} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-stone-400">
              <ImagePlus className="h-5 w-5" strokeWidth={1.5} />
            </div>
          )}
        </div>
        <div className="flex min-w-[200px] flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 transition-[transform,background-color] duration-150 ease-out hover:bg-stone-50 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900/20"
            >
              {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />}
              {uploading ? (isFa ? "در حال آپلود..." : "Uploading...") : (isFa ? "آپلود عکس" : "Upload photo")}
            </button>
            {value ? (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 transition-[transform,background-color] duration-150 ease-out hover:bg-red-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600/20"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                {isFa ? "حذف" : "Clear"}
              </button>
            ) : null}
          </div>
          <input
            type="text"
            dir="ltr"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={isFa ? "لینک یا شناسه تصویر" : "Image URL or asset path"}
            className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700 transition-colors duration-150 ease-out focus:border-stone-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900/15"
          />
        </div>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

export function GalleryImageField({ value = [], onChange, locale }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const isFa = locale === "fa";
  const list = Array.isArray(value) ? value : [];

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    setUploading(true);
    try {
      const uploaded = [];
      for (const file of files) {
        const url = await uploadImageFile(file);
        if (url) uploaded.push(url);
      }
      if (uploaded.length) onChange([...list, ...uploaded]);
    } catch (err) {
      setError(err?.message || (isFa ? "خطا در آپلود تصاویر" : "Upload failed"));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {list.map((src, idx) => (
          <div key={`${src}-${idx}`} className="group relative h-16 w-20 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
            <img src={img(src)} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange(list.filter((_, i) => i !== idx))}
              aria-label={isFa ? "حذف تصویر" : "Remove image"}
              className="absolute right-1 top-1 rounded-md bg-stone-950/75 p-1 text-white opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 focus-visible:opacity-100"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex h-16 w-24 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-stone-300 bg-white text-xs text-stone-600 transition-[transform,border-color,background-color] duration-150 ease-out hover:border-stone-400 hover:bg-stone-50 active:scale-[0.97] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900/20"
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" strokeWidth={1.5} />}
          <span>{isFa ? "افزودن" : "Add"}</span>
        </button>
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
