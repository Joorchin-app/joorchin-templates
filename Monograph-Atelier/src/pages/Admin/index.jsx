import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import modelsSchema from "../../../joorchin/models.json";
import { getPreviewToken, isOwnerStudioPreview } from "@/api/auth";
import { createEntity, deleteEntity, listEntities, updateEntity } from "@/api/joorchin";
import { clearAuthToken, hasAuthToken, logout, me } from "@/api/plugins/auth";
import AdminLayout from "@/components/admin/AdminLayout";
import ApiStatusStrip from "@/components/admin/ApiStatusStrip";
import ModelCrudDrawer from "@/components/admin/ModelCrudDrawer";
import { handleImageError, resolveArtworkImage } from "@/components/atelier/artUtils";
import SeoHead from "@/seo/SeoHead";

const TABLE_COLUMNS = {
  artwork: ["frame", "title", "category", "year"],
  print_edition: ["frame", "title", "edition", "price"],
  service: ["num", "title", "time", "price"],
  series: ["num", "title", "category", "year"],
  hero_frame: ["code", "title", "camera", "location"],
  darkroom_plate: ["slug", "label", "caption"],
  exhibition: ["year", "title", "city"],
  collaboration: ["name", "sortOrder"],
  inquiry: ["name", "phone", "projectType", "trackingCode"],
};

function getRowId(row) {
  return row?._id || row?.id || "";
}

function formatCellValue(value, propDef) {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "boolean") return value ? "بله" : "خیر";
  if (propDef?.enumLabels && propDef.enumLabels[String(value)]) {
    return propDef.enumLabels[String(value)];
  }
  const str = String(value);
  return str.length > 64 ? `${str.slice(0, 64)}…` : str;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const appId = import.meta.env.VITE_APP_ID || "";
  const configured = Boolean(appId);

  const [authReady, setAuthReady] = useState(() =>
    Boolean(!configured || (isOwnerStudioPreview() && getPreviewToken())),
  );
  const [user, setUser] = useState(null);
  const [activeModelName, setActiveModelName] = useState(modelsSchema[0]?.name || "artwork");
  const [recordsByModel, setRecordsByModel] = useState({});
  const [loadingModel, setLoadingModel] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const activeModel = useMemo(
    () => modelsSchema.find((m) => m.name === activeModelName) || modelsSchema[0],
    [activeModelName],
  );

  useEffect(() => {
    document.body.setAttribute("data-theme", "obsidian");
    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  useEffect(() => {
    if (!configured || (isOwnerStudioPreview() && getPreviewToken())) {
      return;
    }

    if (!hasAuthToken()) {
      navigate("/admin/login", { replace: true });
      return;
    }

    let active = true;
    me()
      .then((profile) => {
        if (!active) return;
        setUser(profile?.user || profile || null);
        setAuthReady(true);
      })
      .catch(() => {
        clearAuthToken();
        if (active) navigate("/admin/login", { replace: true });
      });

    return () => {
      active = false;
    };
  }, [configured, navigate]);

  const fetchModelRecords = useCallback(
    async (modelName) => {
      if (!configured) return;
      setLoadingModel(true);
      setError("");
      try {
        const rows = await listEntities(modelName, { sort: "-created_at", limit: 100 });
        setRecordsByModel((prev) => ({
          ...prev,
          [modelName]: Array.isArray(rows) ? rows : [],
        }));
      } catch (err) {
        setError(err instanceof Error ? err.message : `خطا در دریافت داده‌های ${modelName}`);
      } finally {
        setLoadingModel(false);
      }
    },
    [configured],
  );

  useEffect(() => {
    if (!authReady || !configured) return;
    let active = true;
    listEntities(activeModelName, { sort: "-created_at", limit: 100 })
      .then((rows) => {
        if (!active) return;
        setRecordsByModel((prev) => ({
          ...prev,
          [activeModelName]: Array.isArray(rows) ? rows : [],
        }));
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : `خطا در دریافت داده‌های ${activeModelName}`);
      });
    return () => {
      active = false;
    };
  }, [authReady, configured, activeModelName]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeRows = useMemo(
    () => recordsByModel[activeModel?.name] || [],
    [recordsByModel, activeModel],
  );

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return activeRows;
    return activeRows.filter((row) =>
      Object.values(row).some((val) => String(val ?? "").toLowerCase().includes(query)),
    );
  }, [activeRows, search]);

  const columns = useMemo(() => {
    const props = activeModel?.schemaDefinition?.properties || {};
    const preferred = TABLE_COLUMNS[activeModel?.name];
    if (preferred) return preferred.filter((key) => key in props);
    return Object.keys(props).slice(0, 4);
  }, [activeModel]);

  const hasImageColumn = useMemo(() => {
    const props = activeModel?.schemaDefinition?.properties || {};
    return Boolean(props.imageKey || props.imageUrl);
  }, [activeModel]);

  async function handleSaveRecord(payload, existingRecord) {
    if (!configured || !activeModel) return;
    setSaving(true);
    setError("");
    try {
      const id = getRowId(existingRecord);
      if (id) {
        await updateEntity(activeModel.name, id, payload);
        setToast(`رکورد در «${activeModel.schemaDefinition.label}» به‌روزرسانی شد.`);
      } else {
        await createEntity(activeModel.name, payload);
        setToast(`رکورد جدید به «${activeModel.schemaDefinition.label}» اضافه شد.`);
      }
      setDrawerOpen(false);
      setEditingRecord(null);
      await fetchModelRecords(activeModel.name);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteRecord(row) {
    if (!configured || !activeModel || saving) return;
    const id = getRowId(row);
    if (!id) return;
    setSaving(true);
    setError("");
    try {
      await deleteEntity(activeModel.name, id);
      setConfirmDeleteId(null);
      setToast(`رکورد از «${activeModel.schemaDefinition.label}» حذف شد.`);
      await fetchModelRecords(activeModel.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف رکورد ناموفق بود.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      if (hasAuthToken()) await logout();
    } catch {
      /* ignore logout network errors and clear local session */
    }
    clearAuthToken();
    navigate("/admin/login", { replace: true });
  }

  if (!authReady) {
    return (
      <AdminLayout configured={configured} appId={appId}>
        <div className="admin-empty">در حال بررسی دسترسی مدیر...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="پنل مدیریت داده‌های آتلیه"
      subtitle="JOORCHIN STUDIO CRUD DASHBOARD"
      configured={configured}
      appId={appId}
      user={user}
      onLogout={configured && hasAuthToken() ? handleLogout : null}
    >
      <SeoHead title="پنل مدیریت | MONOGRAPH ATELIER" noindex />

      <ApiStatusStrip appId={appId} configured={configured} user={user} />

      {!configured ? (
        <div className="admin-alert is-warn">
          متغیر <code>VITE_APP_ID</code> در محیط فعلی تنظیم نشده است. برای همگام‌سازی زنده و انجام عملیات
          افزودن، ویرایش و حذف با دیتابیس استودیو جورچین (<code>6b13b071bd228a81e55375cd</code>)، اپلیکیشن را
          با شناسه اپ اجرا کنید.
        </div>
      ) : null}

      {toast ? (
        <div className="admin-alert is-success" role="status">
          {toast}
        </div>
      ) : null}

      {error ? (
        <div className="admin-alert is-error" role="alert">
          {error}
        </div>
      ) : null}

      <div className="admin-grid">
        <aside className="admin-sidebar" aria-label="مدل‌های داده">
          <div className="admin-sidebar-title">MODELS ({modelsSchema.length})</div>
          <div className="admin-model-list">
            {modelsSchema.map((model) => {
              const count = recordsByModel[model.name]?.length;
              const isActive = model.name === activeModel?.name;
              return (
                <button
                  key={model.name}
                  type="button"
                  className={`admin-model-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => {
                    setActiveModelName(model.name);
                    setSearch("");
                    setConfirmDeleteId(null);
                  }}
                >
                  <span className="admin-model-meta">
                    <span>{model.schemaDefinition.label}</span>
                    <small>{model.name}</small>
                  </span>
                  <span className="admin-count-pill">
                    {typeof count === "number" ? count : "—"}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="admin-panel" aria-live="polite">
          <div className="admin-panel-head">
            <div>
              <h1 className="admin-panel-title">{activeModel?.schemaDefinition?.label}</h1>
              <p className="admin-panel-desc">{activeModel?.schemaDefinition?.description}</p>
            </div>

            <div className="admin-row-actions">
              <button
                type="button"
                className="btn-ghost"
                disabled={!configured || loadingModel}
                onClick={() => fetchModelRecords(activeModel.name)}
              >
                {loadingModel ? "در حال همگام‌سازی..." : "به‌روزرسانی"}
              </button>
              <button
                type="button"
                className="btn-solid"
                disabled={!configured}
                onClick={() => {
                  setEditingRecord(null);
                  setDrawerOpen(true);
                }}
              >
                + افزودن رکورد جدید
              </button>
            </div>
          </div>

          <div className="admin-toolbar">
            <input
              type="search"
              className="admin-search"
              placeholder={`جست‌وجو در ${activeModel?.schemaDefinition?.label}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
              نمایش {filteredRows.length} از {activeRows.length} رکورد
            </span>
          </div>

          {loadingModel && activeRows.length === 0 ? (
            <div className="admin-empty">در حال دریافت رکوردها از سرور جورچین...</div>
          ) : filteredRows.length === 0 ? (
            <div className="admin-empty">
              {configured
                ? "هیچ رکوردی در این مدل ثبت نشده است. با دکمه «افزودن رکورد جدید» اولین مورد را بسازید."
                : "در حالت پیش‌نمایش محلی بدون VITE_APP_ID داده‌ای از سرور دریافت نمی‌شود."}
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    {hasImageColumn ? <th>تصویر</th> : null}
                    {columns.map((colKey) => (
                      <th key={colKey}>
                        {activeModel.schemaDefinition.properties[colKey]?.label || colKey}
                      </th>
                    ))}
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((row) => {
                    const id = getRowId(row);
                    const confirming = confirmDeleteId === id;
                    return (
                      <tr key={id}>
                        {hasImageColumn ? (
                          <td>
                            <img
                              src={resolveArtworkImage(row)}
                              alt=""
                              className="admin-thumb"
                              onError={handleImageError}
                            />
                          </td>
                        ) : null}

                        {columns.map((colKey) => (
                          <td key={colKey}>
                            {formatCellValue(
                              row[colKey],
                              activeModel.schemaDefinition.properties[colKey],
                            )}
                          </td>
                        ))}

                        <td>
                          <div className="admin-row-actions">
                            <button
                              type="button"
                              className="admin-btn-sm"
                              onClick={() => {
                                setEditingRecord(row);
                                setDrawerOpen(true);
                              }}
                            >
                              ویرایش
                            </button>

                            {confirming ? (
                              <>
                                <button
                                  type="button"
                                  className="admin-btn-sm is-danger"
                                  disabled={saving}
                                  onClick={() => handleDeleteRecord(row)}
                                >
                                  تایید حذف
                                </button>
                                <button
                                  type="button"
                                  className="admin-btn-sm"
                                  disabled={saving}
                                  onClick={() => setConfirmDeleteId(null)}
                                >
                                  لغو
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                className="admin-btn-sm is-danger"
                                onClick={() => setConfirmDeleteId(id)}
                              >
                                حذف
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <ModelCrudDrawer
        key={`${activeModel?.name}-${getRowId(editingRecord) || "new"}-${drawerOpen ? "1" : "0"}`}
        open={drawerOpen}
        model={activeModel}
        record={editingRecord}
        saving={saving}
        onClose={() => {
          setDrawerOpen(false);
          setEditingRecord(null);
        }}
        onSubmit={handleSaveRecord}
      />
    </AdminLayout>
  );
}
