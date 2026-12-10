import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "@/data/artworks";
import { STUDIO_LOGIN_PATH, useStudioWriter } from "@/components/admin/useStudioWriter";
import { useArtworks } from "./artworks-context";
import AtelierDropdown from "./AtelierDropdown";
import { handleImageError, resolveArtworkImage } from "./artUtils";

const ASPECT_OPTIONS = [
  { value: "aspect-[16/10]", label: "16 / 10 — Landscape", code: "16:10" },
  { value: "aspect-[4/3]", label: "4 / 3 — Classic", code: "04:03" },
  { value: "aspect-[4/5]", label: "4 / 5 — Portrait", code: "04:05" },
  { value: "aspect-[3/4]", label: "3 / 4 — Tall", code: "03:04" },
  { value: "aspect-[1/1]", label: "1 / 1 — Square", code: "01:01" },
  { value: "aspect-[16/9]", label: "16 / 9 — Panorama", code: "16:09" },
];

const PRESETS = [
  { key: "plate_01", label: "PLATE 01A · CONCRETE" },
  { key: "hero_02", label: "PLATE 04A · MUSEUM" },
  { key: "hero_03", label: "PLATE 02A · PORTRAIT" },
  { key: "plate_03", label: "PLATE 03A · FASHION" },
  { key: "plate_05", label: "PLATE 05A · CERAMIC" },
  { key: "hero_04", label: "PLATE 06A · DESERT" },
];

const EMPTY_FORM = {
  title: "",
  frame: "",
  category: "architecture",
  year: "۱۴۰۵",
  location: "تهران",
  camera: "HASSELBLAD X2D 100C",
  lens: "55MM F/2.5",
  exposure: "1/250S · ISO 64",
  aspect: "aspect-[4/3]",
  imageKey: "plate_01",
  imageUrl: "",
  note: "",
};

export default function CmsDrawer() {
  const {
    artworks,
    counts,
    cmsOpen,
    setCmsOpen,
    addArtwork,
    deleteArtwork,
    resetArtworks,
    refreshArtworks,
    notify,
    toast,
    configured,
    usingFallback,
    isLoadingArtworks,
    isSavingArtwork,
  } = useArtworks();
  const writer = useStudioWriter();
  const [form, setForm] = useState(EMPTY_FORM);
  const [useCustomUrl, setUseCustomUrl] = useState(false);

  useEffect(() => {
    if (!cmsOpen) return;
    function onKey(event) {
      if (event.key === "Escape") setCmsOpen(false);
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [cmsOpen, setCmsOpen]);

  const nextFrame = useMemo(() => {
    const next = artworks.reduce((max, item) => Math.max(max, Number(item.id) || 0), artworks.length) + 1;
    return `${String(next).padStart(2, "0")}A`;
  }, [artworks]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (isSavingArtwork) return;
    if (!form.title.trim()) {
      notify("عنوان اثر را وارد کنید.");
      return;
    }
    const result = await addArtwork({
      ...form,
      frame: form.frame.trim() || nextFrame,
      imageKey: useCustomUrl ? undefined : form.imageKey,
      imageUrl: useCustomUrl ? form.imageUrl.trim() : undefined,
    });
    if (result?.ok) {
      notify(`«${form.title.trim()}» به مجموعه اضافه شد.`);
      setForm({ ...EMPTY_FORM, frame: nextFrame });
    }
  }

  async function remove(artwork) {
    if (isSavingArtwork) return;
    if (artworks.length <= 1) {
      notify("حذف آخرین اثر ممکن نیست.");
      return;
    }
    const result = await deleteArtwork(artwork.id);
    if (result?.ok) {
      notify(`«${artwork.title}» حذف شد.`);
    }
  }

  const statusText = configured && !writer.canWrite
    ? "این دستگاه به جورچین متصل است، اما فقط مالک آتلیه می‌تواند اثر جدید ثبت یا حذف کند. برای ذخیره در دیتابیس، وارد پنل مدیریت شوید."
    : configured
    ? usingFallback
      ? "متصل به جورچین (در حال نمایش نمونه پیش‌فرض — با افزودن اولین اثر، مجموعه اختصاصی شما در دیتابیس ذخیره می‌شود)."
      : "متصل به دیتابیس جورچین؛ تغییرات شما به‌صورت زنده در مجموعه آتلیه ذخیره می‌شود."
    : "حالت پیش‌نمایش محلی؛ تغییرات در مرورگر ذخیره می‌شود و با اتصال Joorchin app id به جورچین منتقل می‌گردد.";

  return (
    <div id="studio-cms-drawer" className={`cms-drawer ${cmsOpen ? "is-open" : ""}`} aria-hidden={!cmsOpen}>
      <div className="cms-backdrop" onClick={() => setCmsOpen(false)} />
      <div className="cms-panel" role="dialog" aria-modal="true" aria-label="مدیریت آثار">
        <div className="cms-head">
          <div className="cms-title">
            مدیریت آثار آتلیه
            <small>{configured ? "STUDIO CMS · JOORCHIN BACKEND" : "STUDIO CMS · LOCAL CURATION"}</small>
          </div>
          <button type="button" className="cms-close" onClick={() => setCmsOpen(false)} aria-label="بستن">
            ×
          </button>
        </div>

        <div className="cms-body">
          <div className="cms-status">
            <span>{isLoadingArtworks ? "در حال همگام‌سازی با سرور جورچین..." : statusText}</span>
            <span className="status-count">{String(counts.all || 0).padStart(2, "0")} PLATES</span>
          </div>

          {toast ? (
            <div className="booking-confirm" style={{ marginTop: 0, marginBottom: "1.4rem" }} role="status">
              <span className="confirm-text">{toast}</span>
            </div>
          ) : null}

          {writer.configured && !writer.canWrite ? (
            <div className="cms-owner-gate" role="note">
              <span>
                ثبت و حذف اثر فقط با نشست مالک آتلیه در سرور جورچین مجاز است.
              </span>
              <Link to={STUDIO_LOGIN_PATH} className="atelier-link">
                ورود به پنل مدیریت ←
              </Link>
            </div>
          ) : null}

          <form className="cms-form" onSubmit={submit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="cms-title">TITLE — عنوان اثر</label>
                <input
                  id="cms-title"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="مثلاً خانه بتن اکسپوز"
                  value={form.title}
                  onChange={(event) => update("title", event.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="cms-frame">FRAME — کد فریم</label>
                <input
                  id="cms-frame"
                  type="text"
                  maxLength={8}
                  dir="ltr"
                  placeholder={nextFrame}
                  value={form.frame}
                  onChange={(event) => update("frame", event.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="cms-category">CATEGORY — دسته‌بندی</label>
                <AtelierDropdown
                  id="cms-category"
                  value={form.category}
                  options={CATEGORIES.filter((category) => category.id !== "all").map((category) => ({
                    value: category.id,
                    label: category.name,
                  }))}
                  onChange={(nextValue) => update("category", nextValue)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="cms-year">YEAR — سال</label>
                <input
                  id="cms-year"
                  type="text"
                  maxLength={12}
                  value={form.year}
                  onChange={(event) => update("year", event.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="cms-location">LOCATION — موقعیت</label>
                <input
                  id="cms-location"
                  type="text"
                  maxLength={80}
                  value={form.location}
                  onChange={(event) => update("location", event.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="cms-aspect">ASPECT — نسبت قاب</label>
                <AtelierDropdown
                  id="cms-aspect"
                  dir="ltr"
                  value={form.aspect}
                  options={ASPECT_OPTIONS}
                  onChange={(nextValue) => update("aspect", nextValue)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="cms-camera">CAMERA</label>
                <input
                  id="cms-camera"
                  type="text"
                  dir="ltr"
                  maxLength={60}
                  value={form.camera}
                  onChange={(event) => update("camera", event.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="cms-lens">LENS</label>
                <input
                  id="cms-lens"
                  type="text"
                  dir="ltr"
                  maxLength={60}
                  value={form.lens}
                  onChange={(event) => update("lens", event.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="cms-exposure">EXPOSURE</label>
              <input
                id="cms-exposure"
                type="text"
                dir="ltr"
                maxLength={60}
                value={form.exposure}
                onChange={(event) => update("exposure", event.target.value)}
              />
            </div>

            <div>
              <div className="cms-preset-label">
                {useCustomUrl ? "CUSTOM IMAGE URL" : "QUICK-FILL PRESET IMAGE"}
              </div>
              {!useCustomUrl ? (
                <div className="cms-presets">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      style={form.imageKey === preset.key ? { borderColor: "var(--accent)", color: "var(--accent)" } : undefined}
                      onClick={() => update("imageKey", preset.key)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="form-field">
                  <input
                    type="url"
                    dir="ltr"
                    placeholder="https://example.com/image.jpg"
                    value={form.imageUrl}
                    onChange={(event) => update("imageUrl", event.target.value)}
                  />
                </div>
              )}
              <button
                type="button"
                className="atelier-link"
                style={{ marginTop: "0.8rem", background: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}
                onClick={() => setUseCustomUrl((value) => !value)}
              >
                {useCustomUrl ? "استفاده از تصاویر آماده آتلیه" : "استفاده از نشانی تصویر دلخواه"}
              </button>
            </div>

            <div className="form-field">
              <label htmlFor="cms-note">CURATORIAL NOTE — یادداشت کیوریتور</label>
              <textarea
                id="cms-note"
                rows={3}
                maxLength={500}
                placeholder="توضیح کوتاه درباره اثر و شرایط ثبت آن..."
                value={form.note}
                onChange={(event) => update("note", event.target.value)}
              />
            </div>

            <div className="cms-form-actions">
              <button type="submit" className="btn-solid" disabled={isSavingArtwork || !writer.canWrite}>
                {isSavingArtwork ? "در حال ذخیره..." : "+ افزودن به دیوار آثار"}
              </button>
              <button
                type="button"
                className="btn-ghost"
                disabled={isSavingArtwork}
                onClick={() => {
                  if (configured) {
                    refreshArtworks();
                    notify("مجموعه از سرور جورچین بازخوانی شد.");
                  } else {
                    resetArtworks();
                    notify("مجموعه به ۱۶ اثر پیش‌فرض بازگردانی شد.");
                  }
                }}
              >
                {configured ? "به‌روزرسانی از سرور" : "بازنشانی"}
              </button>
            </div>
          </form>

          <div className="cms-divider">ARCHIVE — {artworks.length} PLATES</div>

          <div className="cms-items">
            {artworks.map((artwork) => (
              <div key={artwork.id} className="cms-item">
                <img src={resolveArtworkImage(artwork)} alt="" onError={handleImageError} />
                <div>
                  <div className="item-title">{artwork.title}</div>
                  <div className="item-meta">
                    {artwork.frame} · {artwork.catName} · {artwork.year}
                  </div>
                </div>
                <button
                  type="button"
                  className="item-delete"
                  disabled={artworks.length <= 1 || !writer.canWrite}
                  onClick={() => remove(artwork)}
                >
                  DELETE
                </button>
              </div>
            ))}
          </div>

          <p className="cms-note">
            {!configured
              ? "یادداشت: در نبود Joorchin app id این بخش فقط در مرورگر ذخیره می‌شود و به سرور جورچین نمی‌رسد."
              : writer.canWrite
                ? "مدیریت آثار به مدل artwork در جورچین متصل است؛ این نشست اجازه ثبت و حذف دارد."
                : "مدل artwork فقط برای مالک آتلیه قابل نوشتن است. برای ذخیره واقعی، از پنل مدیریت وارد شوید."}
          </p>
        </div>
      </div>
    </div>
  );
}
