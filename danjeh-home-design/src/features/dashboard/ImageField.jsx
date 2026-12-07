import { useEffect, useRef, useState } from "react";
import { ImagePlus, Link2, Loader2, Trash2, Upload } from "lucide-react";
import { APP_ID, getClient } from "@/lib/joorchin-sdk";
import { img } from "@/site/shared";
import { compressImage } from "@/features/dashboard/compressImage";

async function uploadImageFile(file) {
  const compressed = await compressImage(file, { maxSize: 1600, quality: 0.8 });
  const client = await getClient();
  const res = await client.backoffice.media.uploadAsset(compressed, compressed.name);
  if (res?.permalink && APP_ID) {
    return `/api/v1/apps/${encodeURIComponent(APP_ID)}/assets/${encodeURIComponent(res.permalink)}`;
  }
  return res?.permalink || res?.url || res?.hostedName || "";
}

function resolvePreviewSrc(value, localPreview) {
  if (localPreview) return localPreview;
  if (!value) return "";
  const resolved = img(value);
  if (resolved.startsWith("data:image/svg+xml,") && /^(https?:\/\/|\/|data:|blob:)/i.test(String(value))) {
    return String(value);
  }
  return resolved;
}

export function SingleImageField({ value, onChange, locale, onBusyChange }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [localPreview, setLocalPreview] = useState("");
  const [dragging, setDragging] = useState(false);
  const [showUrl, setShowUrl] = useState(false);
  const [error, setError] = useState("");
  const isFa = locale === "fa";

  useEffect(() => {
    return () => {
      if (localPreview) URL.revokeObjectURL(localPreview);
    };
  }, [localPreview]);

  const uploadFile = async (file) => {
    if (!file) return;
    setError("");
    const objectUrl = URL.createObjectURL(file);
    setLocalPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });
    setUploading(true);
    onBusyChange?.(true);
    try {
      const url = await uploadImageFile(file);
      if (url) onChange(url);
    } catch (err) {
      URL.revokeObjectURL(objectUrl);
      setLocalPreview("");
      setError(err?.message || (isFa ? "خطا در آپلود تصویر" : "Image upload failed"));
    } finally {
      setUploading(false);
      onBusyChange?.(false);
    }
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    await uploadFile(file);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) await uploadFile(file);
  };

  const handleClear = () => {
    if (localPreview) {
      URL.revokeObjectURL(localPreview);
      setLocalPreview("");
    }
    onChange("");
  };

  const previewSrc = resolvePreviewSrc(value, localPreview);

  return (
    <div className="space-y-2.5">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`relative overflow-hidden rounded-2xl border-2 border-dashed transition-colors duration-150 ease-out ${
          dragging
            ? "border-[#8C5A3C] bg-[#F6EFE6]"
            : previewSrc
              ? "border-[#E2D8C8] bg-white"
              : "border-[#D6C9B8] bg-[#FAF7F2] hover:border-[#B5A28D]"
        }`}
      >
        {previewSrc ? (
          <div className="relative aspect-[16/10] w-full bg-[#EFE9DF]">
            <img src={previewSrc} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/65 via-black/25 to-transparent p-3">
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 text-xs font-medium text-[#1D1815] shadow-xs transition-[transform,background-color] duration-150 ease-out hover:bg-white active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5 text-[#8C5A3C]" strokeWidth={1.75} />}
                {uploading ? (isFa ? "در حال آپلود..." : "Uploading...") : (isFa ? "تغییر عکس" : "Replace photo")}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-xl bg-white/95 px-2.5 py-1.5 text-xs font-medium text-red-600 shadow-xs transition-[transform,background-color] duration-150 ease-out hover:bg-white active:scale-[0.97]"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                {isFa ? "حذف" : "Remove"}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 py-10 px-4 text-center disabled:cursor-not-allowed disabled:opacity-60"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFE6D9] text-[#8C5A3C]">
              {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" strokeWidth={1.75} />}
            </div>
            <div>
              <p className="text-sm font-medium text-[#1D1815]">
                {uploading
                  ? (isFa ? "در حال آپلود تصویر..." : "Uploading photo...")
                  : (isFa ? "برای انتخاب عکس کلیک کنید یا اینجا بکشید" : "Click to upload or drag and drop")}
              </p>
              <p className="mt-0.5 text-xs text-[#7B6F63]">
                {isFa ? "فرمت‌های JPG، PNG یا WebP" : "PNG, JPG, or WebP"}
              </p>
            </div>
          </button>
        )}
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShowUrl((s) => !s)}
          className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#7B6F63] transition-colors duration-150 ease-out hover:text-[#1D1815]"
        >
          <Link2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          {showUrl
            ? (isFa ? "بستن فیلد لینک" : "Hide URL field")
            : (isFa ? "یا لینک تصویر را وارد کنید" : "Or paste image URL")}
        </button>
      </div>

      {showUrl ? (
        <input
          type="text"
          dir="ltr"
          value={value || ""}
          onChange={(e) => {
            if (localPreview) {
              URL.revokeObjectURL(localPreview);
              setLocalPreview("");
            }
            onChange(e.target.value);
          }}
          placeholder="https://..."
          className="w-full rounded-xl border border-[#DFD6C9] bg-white px-3 py-2 text-xs text-[#1D1815] transition-colors duration-150 ease-out focus:border-[#8C5A3C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/20"
        />
      ) : null}

      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

export function GalleryImageField({ value = [], onChange, locale, onBusyChange }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [localPreviews, setLocalPreviews] = useState({});
  const [error, setError] = useState("");
  const isFa = locale === "fa";
  const list = Array.isArray(value) ? value : [];

  useEffect(() => {
    return () => {
      for (const url of Object.values(localPreviews)) URL.revokeObjectURL(url);
    };
  }, [localPreviews]);

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    setUploading(true);
    onBusyChange?.(true);
    try {
      const uploaded = [];
      const previews = {};
      for (const file of files) {
        const objectUrl = URL.createObjectURL(file);
        const url = await uploadImageFile(file);
        if (url) {
          uploaded.push(url);
          previews[url] = objectUrl;
        } else {
          URL.revokeObjectURL(objectUrl);
        }
      }
      if (uploaded.length) {
        setLocalPreviews((prev) => ({ ...prev, ...previews }));
        onChange([...list, ...uploaded]);
      }
    } catch (err) {
      setError(err?.message || (isFa ? "خطا در آپلود تصاویر" : "Upload failed"));
    } finally {
      setUploading(false);
      onBusyChange?.(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {list.map((src, idx) => (
          <div key={`${src}-${idx}`} className="group relative h-16 w-20 overflow-hidden rounded-xl border border-[#DFD6C9] bg-[#EFE9DF]">
            <img src={resolvePreviewSrc(src, localPreviews[src])} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange(list.filter((_, i) => i !== idx))}
              aria-label={isFa ? "حذف تصویر" : "Remove image"}
              className="absolute right-1 top-1 cursor-pointer rounded-md bg-stone-950/75 p-1 text-white opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 focus-visible:opacity-100"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex h-16 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#D6C9B8] bg-white text-xs text-[#6D6257] transition-[transform,border-color,background-color] duration-150 ease-out hover:border-[#8C5A3C] hover:bg-[#FAF7F2] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/20"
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
