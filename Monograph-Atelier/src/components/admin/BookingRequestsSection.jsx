import { useMemo, useState } from "react";

function getRowId(row) {
  return row?._id || row?.id || row?.code || "";
}

function formatDate(value) {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(parsed);
  } catch {
    return parsed.toLocaleString();
  }
}

export default function BookingRequestsSection({
  requests = [],
  loading = false,
  saving = false,
  configured = false,
  onRefresh,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return requests;
    return requests.filter((row) =>
      [row.name, row.phone, row.projectType, row.type, row.message, row.trackingCode, row.code]
        .some((val) => String(val ?? "").toLowerCase().includes(query)),
    );
  }, [requests, search]);

  return (
    <section className="admin-panel admin-bookings-section" aria-label="درخواست‌های رزرو و استعلام">
      <div className="admin-panel-head">
        <div>
          <h2 className="admin-panel-title">درخواست‌های رزرو و استعلام</h2>
          <p className="admin-panel-desc">
            درخواست‌های ثبت‌شده از فرم BookingSection (نام، شماره تماس، نوع پروژه و یادداشت).
          </p>
        </div>

        <div className="admin-row-actions">
          <button
            type="button"
            className="btn-ghost"
            disabled={loading}
            onClick={onRefresh}
          >
            {loading ? "در حال همگام‌سازی..." : "به‌روزرسانی"}
          </button>
        </div>
      </div>

      <div className="admin-toolbar">
        <input
          type="search"
          className="admin-search"
          placeholder="جست‌وجو بر اساس نام، شماره تماس، نوع پروژه، کد پیگیری یا یادداشت..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
          نمایش {filtered.length} از {requests.length} درخواست
        </span>
      </div>

      {loading && requests.length === 0 ? (
        <div className="admin-empty">در حال دریافت درخواست‌ها از سرور جورچین...</div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty">
          {configured
            ? "هنوز هیچ درخواست رزروی ثبت نشده است."
            : "در حالت پیش‌نمایش محلی هنوز درخواستی در مرورگر ثبت نشده است."}
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>کد پیگیری</th>
                <th>نام و نام خانوادگی</th>
                <th>شماره تماس</th>
                <th>نوع پروژه</th>
                <th>تاریخ پیشنهادی</th>
                <th>یادداشت / شرح پروژه</th>
                <th>تاریخ ثبت</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const id = getRowId(row);
                const confirming = confirmDeleteId === id;
                const tracking = row.trackingCode || row.code || "—";
                const projectType = row.projectType || row.type || "—";
                const preferredDate = row.preferredDate || row.date || "—";
                const createdAt = row.created_at || row.createdAt;
                return (
                  <tr key={id || `${tracking}-${row.phone}`}>
                    <td>
                      <code dir="ltr" className="admin-booking-code">
                        {tracking}
                      </code>
                    </td>
                    <td>{row.name || "—"}</td>
                    <td>
                      {row.phone ? (
                        <a href={`tel:${row.phone}`} dir="ltr" className="admin-booking-phone">
                          {row.phone}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>{projectType}</td>
                    <td dir="ltr">{preferredDate}</td>
                    <td className="admin-booking-note">{row.message || "—"}</td>
                    <td>{formatDate(createdAt)}</td>
                    <td>
                      <div className="admin-row-actions">
                        {configured && onEdit ? (
                          <button
                            type="button"
                            className="admin-btn-sm"
                            onClick={() => onEdit(row)}
                          >
                            ویرایش
                          </button>
                        ) : null}

                        {confirming ? (
                          <>
                            <button
                              type="button"
                              className="admin-btn-sm is-danger"
                              disabled={saving}
                              onClick={() => {
                                onDelete?.(row);
                                setConfirmDeleteId(null);
                              }}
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
  );
}
