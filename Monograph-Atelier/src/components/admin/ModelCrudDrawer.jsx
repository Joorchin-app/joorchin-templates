import { useEffect, useMemo, useState } from "react";
import assetsManifest from "../../../joorchin/assets.json";
import AtelierDropdown from "@/components/atelier/AtelierDropdown";
import { handleImageError, resolveImageKey } from "@/components/atelier/artUtils";

const ASSET_KEYS = Object.keys(assetsManifest);
const LONG_TEXT_FIELDS = new Set(["message", "note", "story", "scope", "caption", "headline"]);
const LTR_FIELDS = new Set([
  "frame",
  "code",
  "slug",
  "num",
  "en",
  "camera",
  "lens",
  "exposure",
  "span",
  "aspect",
  "imageKey",
  "imageUrl",
  "size",
  "paper",
  "phone",
  "trackingCode",
  "city",
  "year",
  "sortOrder",
]);

function buildInitialValues(schemaDefinition, record) {
  const props = schemaDefinition?.properties || {};
  const initial = {};
  for (const [key, def] of Object.entries(props)) {
    if (record && record[key] !== undefined && record[key] !== null) {
      initial[key] = record[key];
    } else if (def.default !== undefined) {
      initial[key] = def.default;
    } else if (def.type === "boolean") {
      initial[key] = false;
    } else if (def.type === "number") {
      initial[key] = "";
    } else if (Array.isArray(def.enum) && def.enum.length > 0) {
      initial[key] = def.enum[0];
    } else {
      initial[key] = "";
    }
  }
  return initial;
}

/**
 * Schema-driven Create / Update drawer modeled on CmsDrawer.
 * Renders fields from any model in `joorchin/models.json`.
 */
export default function ModelCrudDrawer({
  open,
  model,
  record = null,
  saving = false,
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(record?._id || record?.id);
  const schema = model?.schemaDefinition;
  const properties = useMemo(() => schema?.properties || {}, [schema]);
  const requiredSet = useMemo(() => new Set(schema?.required || []), [schema]);
  const [values, setValues] = useState(() => buildInitialValues(schema, record));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    function onKey(event) {
      if (event.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  function updateField(key, nextValue) {
    setValues((current) => ({ ...current, [key]: nextValue }));
    setError("");
  }

  async function handleFormSubmit(event) {
    event.preventDefault();
    if (saving) return;

    const payload = {};
    for (const [key, def] of Object.entries(properties)) {
      const raw = values[key];
      if (def.type === "boolean") {
        payload[key] = Boolean(raw);
        continue;
      }
      if (def.type === "number") {
        if (raw === "" || raw === null || raw === undefined) {
          if (requiredSet.has(key)) {
            setError(`فیلد «${def.label || key}» الزامی است.`);
            return;
          }
          continue;
        }
        const num = Number(raw);
        if (Number.isNaN(num)) {
          setError(`مقدار «${def.label || key}» باید عدد باشد.`);
          return;
        }
        payload[key] = num;
        continue;
      }

      const str = String(raw ?? "").trim();
      if (!str) {
        if (requiredSet.has(key)) {
          setError(`فیلد «${def.label || key}» الزامی است.`);
          return;
        }
        continue;
      }
      payload[key] = str;
    }

    try {
      await onSubmit?.(payload, record);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره اطلاعات با خطا مواجه شد.");
    }
  }

  const previewSrc = values.imageUrl
    ? String(values.imageUrl)
    : values.imageKey
      ? resolveImageKey(String(values.imageKey))
      : null;

  return (
    <div className={`cms-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="cms-backdrop" onClick={() => onClose?.()} />
      <div
        className="cms-panel"
        role="dialog"
        aria-modal="true"
        aria-label={isEditing ? `ویرایش ${schema?.label || ""}` : `افزودن ${schema?.label || ""}`}
      >
        <div className="cms-head">
          <div className="cms-title">
            {isEditing ? `ویرایش در «${schema?.label}»` : `افزودن به «${schema?.label}»`}
            <small>{model?.name?.toUpperCase()} · JOORCHIN CRUD</small>
          </div>
          <button type="button" className="cms-close" onClick={() => onClose?.()} aria-label="بستن">
            ×
          </button>
        </div>

        <div className="cms-body">
          {error ? (
            <div className="admin-alert is-error" role="alert">
              {error}
            </div>
          ) : null}

          {previewSrc ? (
            <div style={{ marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.9rem" }}>
              <img
                src={previewSrc}
                alt="پیش‌نمایش تصویر"
                className="admin-thumb"
                style={{ width: 72, height: 72 }}
                onError={handleImageError}
              />
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                پیش‌نمایش تصویر فعلی
              </div>
            </div>
          ) : null}

          <form className="cms-form" onSubmit={handleFormSubmit}>
            {Object.entries(properties).map(([key, def]) => {
              const isRequired = requiredSet.has(key);
              const labelText = `${def.label || key}${isRequired ? " *" : ""}`;

              if (def.type === "boolean") {
                return (
                  <div key={key} className="form-field">
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={Boolean(values[key])}
                        onChange={(e) => updateField(key, e.target.checked)}
                      />
                      <span>{labelText}</span>
                    </label>
                    {def.description ? (
                      <small style={{ color: "var(--text-muted)", fontSize: 11 }}>{def.description}</small>
                    ) : null}
                  </div>
                );
              }

              if (Array.isArray(def.enum) && def.enum.length > 0) {
                return (
                  <div key={key} className="form-field">
                    <label htmlFor={`crud-${key}`}>{labelText}</label>
                    <AtelierDropdown
                      id={`crud-${key}`}
                      value={String(values[key] ?? def.enum[0])}
                      options={def.enum.map((val) => ({
                        value: val,
                        label: def.enumLabels?.[val] || val,
                      }))}
                      onChange={(nextVal) => updateField(key, nextVal)}
                    />
                  </div>
                );
              }

              if (key === "imageKey") {
                return (
                  <div key={key} className="form-field">
                    <label htmlFor={`crud-${key}`}>{labelText}</label>
                    <input
                      id={`crud-${key}`}
                      type="text"
                      dir="ltr"
                      maxLength={def.maxLength}
                      placeholder="مثلاً plate_01"
                      value={values[key] ?? ""}
                      onChange={(e) => updateField(key, e.target.value)}
                    />
                    <div className="cms-presets" style={{ marginTop: "0.5rem" }}>
                      {ASSET_KEYS.slice(0, 8).map((assetKey) => (
                        <button
                          key={assetKey}
                          type="button"
                          style={
                            values[key] === assetKey
                              ? { borderColor: "var(--accent)", color: "var(--accent)" }
                              : undefined
                          }
                          onClick={() => updateField(key, assetKey)}
                        >
                          {assetKey}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              if (LONG_TEXT_FIELDS.has(key) || (def.maxLength && def.maxLength > 240)) {
                return (
                  <div key={key} className="form-field">
                    <label htmlFor={`crud-${key}`}>{labelText}</label>
                    <textarea
                      id={`crud-${key}`}
                      rows={3}
                      required={isRequired}
                      maxLength={def.maxLength}
                      placeholder={def.description}
                      value={values[key] ?? ""}
                      onChange={(e) => updateField(key, e.target.value)}
                    />
                  </div>
                );
              }

              return (
                <div key={key} className="form-field">
                  <label htmlFor={`crud-${key}`}>{labelText}</label>
                  <input
                    id={`crud-${key}`}
                    type={def.type === "number" ? "number" : "text"}
                    dir={LTR_FIELDS.has(key) ? "ltr" : "rtl"}
                    required={isRequired}
                    maxLength={def.maxLength}
                    placeholder={def.description}
                    value={values[key] ?? ""}
                    onChange={(e) => updateField(key, e.target.value)}
                  />
                </div>
              );
            })}

            <div className="cms-form-actions">
              <button type="submit" className="btn-solid" disabled={saving}>
                {saving ? "در حال ذخیره..." : isEditing ? "ذخیره تغییرات" : "+ ثبت رکورد جدید"}
              </button>
              <button type="button" className="btn-ghost" disabled={saving} onClick={() => onClose?.()}>
                انصراف
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
