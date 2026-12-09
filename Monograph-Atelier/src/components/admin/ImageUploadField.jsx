import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import assetsManifest from "../../../joorchin/assets.json";
import { handleImageError, resolveImageKey } from "@/components/atelier/artUtils";
import {
  listStudioAssets,
  normalizeJoorchinError,
  uploadStudioAsset,
} from "@/lib/joorchin-sdk";

const ASSET_KEYS = Object.keys(assetsManifest);

/**
 * Unified image selector & Studio uploader for admin model drawers.
 * Syncs uploaded files directly to Joorchin Studio (`/api/v1/apps/:appId/assets/upload`)
 * and writes the resulting `/api/v1/apps/:appId/assets/:permalink` path to `imageUrl`.
 */
export default function ImageUploadField({
  configured = false,
  hasImageKey = true,
  hasImageUrl = true,
  imageKey = "",
  imageUrl = "",
  altHint = "",
  disabled = false,
  onChange,
  onUploadingChange,
}) {
  const inputId = useId();
  const fileInputRef = useRef(null);

  const [tab, setTab] = useState(() => {
    if (imageUrl) return "upload";
    if (imageKey && hasImageKey) return "preset";
    return "upload";
  });
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");

  const libraryLoadedRef = useRef(false);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [libraryError, setLibraryError] = useState("");
  const [libraryItems, setLibraryItems] = useState([]);

  useEffect(() => {
    onUploadingChange?.(uploading);
  }, [uploading, onUploadingChange]);

  const previewSrc = useMemo(() => {
    if (imageUrl) return String(imageUrl);
    if (imageKey && hasImageKey) {
      try {
        return resolveImageKey(String(imageKey));
      } catch {
        return "";
      }
    }
    return "";
  }, [imageUrl, imageKey, hasImageKey]);

  const sourceBadge = useMemo(() => {
    if (imageUrl) {
      return String(imageUrl).includes("/assets/")
        ? "فایل استودیو جورچین"
        : "نشانی مستقیم تصویر";
    }
    if (imageKey) return `کلید داخلی (${imageKey})`;
    return "";
  }, [imageUrl, imageKey]);

  const loadLibrary = useCallback(async () => {
    if (!configured) return;
    libraryLoadedRef.current = true;
    setLibraryLoading(true);
    setLibraryError("");
    try {
      const items = await listStudioAssets({ limit: 30 });
      setLibraryItems(items);
    } catch (err) {
      setLibraryError(
        normalizeJoorchinError(err, "دریافت فهرست رسانه‌های استودیو ناموفق بود."),
      );
    } finally {
      setLibraryLoading(false);
    }
  }, [configured]);

  async function processFile(file) {
    if (!file || uploading || disabled) return;
    if (!configured) {
      setUploadError(
        "برای آپلود تصویر به استودیو جورچین، شناسه اپ (VITE_APP_ID) باید تنظیم شده باشد.",
      );
      return;
    }

    setUploading(true);
    setUploadError("");
    setUploadStatus("");
    setSelectedFileName(file.name);

    try {
      const result = await uploadStudioAsset(file, { alt: altHint || file.name });
      onChange?.({ imageUrl: result.url, imageKey: "" });
      setUploadStatus(`«${file.name}» با موفقیت در استودیو جورچین آپلود و متصل شد.`);
      if (libraryLoadedRef.current) {
        loadLibrary();
      }
    } catch (err) {
      setUploadError(normalizeJoorchinError(err, "آپلود تصویر با خطا مواجه شد."));
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    setDragging(false);
    if (disabled || uploading) return;
    const file = event.dataTransfer?.files?.[0];
    if (file) processFile(file);
  }

  function handleClearImage() {
    setUploadStatus("");
    setUploadError("");
    setSelectedFileName("");
    onChange?.({ imageUrl: "", imageKey: "" });
  }

  return (
    <div className="admin-upload-block">
      <div className="admin-upload-head">
        <span className="admin-upload-title">تصویر رکورد (همگام با استودیو جورچین)</span>
        {previewSrc ? (
          <button
            type="button"
            className="admin-btn-sm is-danger"
            disabled={disabled || uploading}
            onClick={handleClearImage}
          >
            پاک کردن تصویر
          </button>
        ) : null}
      </div>

      {previewSrc ? (
        <div className="admin-upload-preview">
          <img
            src={previewSrc}
            alt="پیش‌نمایش تصویر"
            className="admin-upload-preview-img"
            onError={handleImageError}
          />
          <div className="admin-upload-preview-meta">
            <span className="admin-upload-badge">{sourceBadge}</span>
            <code dir="ltr" className="admin-upload-path">
              {imageUrl || imageKey}
            </code>
          </div>
        </div>
      ) : (
        <div className="admin-upload-empty-preview">
          هنوز تصویری برای این رکورد انتخاب یا آپلود نشده است.
        </div>
      )}

      <div className="admin-upload-tabs" role="tablist" aria-label="روش انتخاب تصویر">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "upload"}
          className={`admin-upload-tab ${tab === "upload" ? "is-active" : ""}`}
          onClick={() => setTab("upload")}
        >
          آپلود فایل جدید
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "library"}
          className={`admin-upload-tab ${tab === "library" ? "is-active" : ""}`}
          onClick={() => {
            setTab("library");
            if (configured && !libraryLoadedRef.current) {
              loadLibrary();
            }
          }}
        >
          رسانه‌های استودیو
        </button>
        {hasImageKey ? (
          <button
            type="button"
            role="tab"
            aria-selected={tab === "preset"}
            className={`admin-upload-tab ${tab === "preset" ? "is-active" : ""}`}
            onClick={() => setTab("preset")}
          >
            تصاویر آماده آتلیه
          </button>
        ) : null}
        {hasImageUrl ? (
          <button
            type="button"
            role="tab"
            aria-selected={tab === "url"}
            className={`admin-upload-tab ${tab === "url" ? "is-active" : ""}`}
            onClick={() => setTab("url")}
          >
            نشانی مستقیم
          </button>
        ) : null}
      </div>

      {tab === "upload" ? (
        <div
          className={`admin-dropzone ${dragging ? "is-dragging" : ""} ${uploading ? "is-uploading" : ""}`}
          onDragEnter={(e) => {
            e.preventDefault();
            if (!disabled && !uploading) setDragging(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled && !uploading) setDragging(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setDragging(false);
          }}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/*"
            disabled={disabled || uploading}
            className="admin-dropzone-input"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) processFile(file);
            }}
          />
          <label htmlFor={inputId} className="admin-dropzone-label">
            <span className="admin-dropzone-icon" aria-hidden="true">
              ↑
            </span>
            <span className="admin-dropzone-main">
              {uploading
                ? `در حال آپلود «${selectedFileName}» به استودیو جورچین...`
                : "تصویر را اینجا رها کنید یا برای انتخاب فایل کلیک کنید"}
            </span>
            <span className="admin-dropzone-hint">
              JPG, PNG, WEBP, AVIF · حداکثر ۵۰ مگابایت · ذخیره مستقیم در Studio Assets
            </span>
          </label>
        </div>
      ) : null}

      {tab === "library" ? (
        <div className="admin-media-library">
          <div className="admin-media-library-bar">
            <span>فایل‌های آپلودشده در استودیو جورچین</span>
            <button
              type="button"
              className="admin-btn-sm"
              disabled={!configured || libraryLoading}
              onClick={loadLibrary}
            >
              {libraryLoading ? "در حال دریافت..." : "بازخوانی"}
            </button>
          </div>

          {!configured ? (
            <div className="admin-media-library-empty">
              در حالت پیش‌نمایش محلی بدون VITE_APP_ID دسترسی به رسانه‌های استودیو وجود ندارد.
            </div>
          ) : libraryError ? (
            <div className="admin-alert is-error" role="alert">
              {libraryError}
            </div>
          ) : libraryLoading && libraryItems.length === 0 ? (
            <div className="admin-media-library-empty">در حال دریافت فهرست رسانه‌ها...</div>
          ) : libraryItems.length === 0 ? (
            <div className="admin-media-library-empty">
              هنوز فایلی در استودیو آپلود نشده است. از تب «آپلود فایل جدید» اولین تصویر را بارگذاری کنید.
            </div>
          ) : (
            <div className="admin-media-grid">
              {libraryItems.map((asset) => {
                const isSelected = imageUrl === asset.url;
                const label = asset.originalName || asset.hostedName || asset.permalink || "asset";
                return (
                  <button
                    key={asset.permalink || asset.url}
                    type="button"
                    className={`admin-media-tile ${isSelected ? "is-selected" : ""}`}
                    title={label}
                    onClick={() => {
                      setUploadError("");
                      setUploadStatus("");
                      onChange?.({ imageUrl: asset.url, imageKey: "" });
                    }}
                  >
                    <img src={asset.url} alt={label} loading="lazy" onError={handleImageError} />
                    <span className="admin-media-tile-name" dir="ltr">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : null}

      {tab === "preset" && hasImageKey ? (
        <div className="admin-preset-grid">
          {ASSET_KEYS.map((assetKey) => {
            const isSelected = !imageUrl && imageKey === assetKey;
            let thumb = "";
            try {
              thumb = resolveImageKey(assetKey);
            } catch {
              thumb = "";
            }
            return (
              <button
                key={assetKey}
                type="button"
                className={`admin-media-tile ${isSelected ? "is-selected" : ""}`}
                onClick={() => {
                  setUploadError("");
                  setUploadStatus("");
                  onChange?.({ imageKey: assetKey, imageUrl: "" });
                }}
              >
                {thumb ? (
                  <img src={thumb} alt={assetKey} loading="lazy" onError={handleImageError} />
                ) : null}
                <span className="admin-media-tile-name" dir="ltr">
                  {assetKey}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      {tab === "url" && hasImageUrl ? (
        <div className="form-field" style={{ marginTop: "0.5rem" }}>
          <label htmlFor={`${inputId}-url`}>نشانی مستقیم تصویر (imageUrl)</label>
          <input
            id={`${inputId}-url`}
            type="text"
            dir="ltr"
            maxLength={500}
            placeholder="/api/v1/apps/.../assets/... یا https://..."
            value={imageUrl}
            onChange={(e) => {
              setUploadError("");
              setUploadStatus("");
              onChange?.({ imageUrl: e.target.value, imageKey: e.target.value ? "" : imageKey });
            }}
          />
        </div>
      ) : null}

      {uploadStatus ? (
        <div className="admin-alert is-success" style={{ marginTop: "0.65rem", marginBottom: 0 }} role="status">
          {uploadStatus}
        </div>
      ) : null}

      {uploadError ? (
        <div className="admin-alert is-error" style={{ marginTop: "0.65rem", marginBottom: 0 }} role="alert">
          {uploadError}
        </div>
      ) : null}
    </div>
  );
}
