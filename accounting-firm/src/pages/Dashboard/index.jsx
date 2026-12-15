import { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Lock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  useEntityList,
  useEntityMutation,
} from "@/api/hooks";
import { getAuthHeaders } from "@/api/auth";
import {
  clearAuthToken,
  hasAuthToken,
  requestAdminOtp,
  verifyAdminOtp,
  SITE_ADMIN_LOGIN_PATH,
} from "@/api/plugins/auth";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { EDITORIAL_ASSET_KEYS } from "@/site/prose";
import { ErrorNotice, RowsSkeleton } from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

/**
 * Schema metadata for staff CRUD across all 8 Joorchin collections.
 */
const COLLECTIONS = [
  {
    slug: "engagementrequest",
    labelEn: "Consultation Requests",
    labelFa: "درخواست‌های مشاوره",
    sort: "-createdAt",
    titleField: "clientName",
    subtitleField: "service",
    canCreate: false,
    fields: [
      { key: "clientName", label: "Client Name", type: "text", required: true },
      { key: "email", label: "Email", type: "text", required: true },
      { key: "phone", label: "Phone", type: "text" },
      { key: "company", label: "Company", type: "text" },
      { key: "service", label: "Service", type: "text" },
      { key: "preferredDate", label: "Preferred Date", type: "text" },
      {
        key: "status",
        label: "Status",
        type: "select",
        options: ["new", "reviewed", "scheduled", "archived"],
      },
      { key: "message", label: "Message", type: "textarea" },
    ],
  },
  {
    slug: "service",
    labelEn: "Services",
    labelFa: "خدمات",
    sort: "sortOrder",
    titleField: "titleEn",
    subtitleField: "category",
    canCreate: true,
    fields: [
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "titleEn", label: "Title (EN)", type: "text", required: true },
      { key: "titleFa", label: "Title (FA)", type: "text", required: true },
      {
        key: "category",
        label: "Category",
        type: "select",
        options: ["bookkeeping", "tax", "advisory", "audit", "payroll"],
        required: true,
      },
      { key: "summaryEn", label: "Summary (EN)", type: "textarea", required: true },
      { key: "summaryFa", label: "Summary (FA)", type: "textarea", required: true },
      { key: "descriptionEn", label: "Description (EN)", type: "textarea" },
      { key: "descriptionFa", label: "Description (FA)", type: "textarea" },
      { key: "deliverablesEn", label: "Deliverables (EN, one per line)", type: "array" },
      { key: "deliverablesFa", label: "Deliverables (FA, one per line)", type: "array" },
      { key: "benefitsEn", label: "Benefits (EN, one per line)", type: "array" },
      { key: "benefitsFa", label: "Benefits (FA, one per line)", type: "array" },
      { key: "idealForEn", label: "Ideal For (EN)", type: "text" },
      { key: "idealForFa", label: "Ideal For (FA)", type: "text" },
      { key: "turnaroundEn", label: "Cadence (EN)", type: "text" },
      { key: "turnaroundFa", label: "Cadence (FA)", type: "text" },
      { key: "startingPriceUsd", label: "Starting Fee (USD)", type: "number" },
      { key: "imageKey", label: "Image Key", type: "select", options: EDITORIAL_ASSET_KEYS },
      { key: "sortOrder", label: "Sort Order", type: "number" },
      { key: "featured", label: "Featured", type: "boolean" },
      { key: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    slug: "team_member",
    labelEn: "Team Members",
    labelFa: "اعضای تیم",
    sort: "sortOrder",
    titleField: "nameEn",
    subtitleField: "roleEn",
    canCreate: true,
    fields: [
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "nameEn", label: "Name (EN)", type: "text", required: true },
      { key: "nameFa", label: "Name (FA)", type: "text", required: true },
      { key: "roleEn", label: "Role (EN)", type: "text", required: true },
      { key: "roleFa", label: "Role (FA)", type: "text", required: true },
      {
        key: "specialty",
        label: "Specialty",
        type: "select",
        options: ["leadership", "tax", "bookkeeping", "advisory", "audit"],
        required: true,
      },
      { key: "credentials", label: "Credentials", type: "text" },
      { key: "experienceYears", label: "Years Experience", type: "number" },
      { key: "languagesEn", label: "Languages (EN)", type: "text" },
      { key: "languagesFa", label: "Languages (FA)", type: "text" },
      { key: "educationEn", label: "Education (EN)", type: "text" },
      { key: "educationFa", label: "Education (FA)", type: "text" },
      { key: "bioEn", label: "Bio (EN)", type: "textarea", required: true },
      { key: "bioFa", label: "Bio (FA)", type: "textarea", required: true },
      { key: "imageKey", label: "Image Key", type: "select", options: EDITORIAL_ASSET_KEYS },
      { key: "sortOrder", label: "Sort Order", type: "number" },
      { key: "featured", label: "Featured", type: "boolean" },
      { key: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    slug: "testimonial",
    labelEn: "Client Stories",
    labelFa: "تجربه موکلان",
    sort: "sortOrder",
    titleField: "clientNameEn",
    subtitleField: "companyEn",
    canCreate: true,
    fields: [
      { key: "clientNameEn", label: "Client Name (EN)", type: "text", required: true },
      { key: "clientNameFa", label: "Client Name (FA)", type: "text", required: true },
      { key: "roleEn", label: "Role (EN)", type: "text" },
      { key: "roleFa", label: "Role (FA)", type: "text" },
      { key: "companyEn", label: "Company (EN)", type: "text", required: true },
      { key: "companyFa", label: "Company (FA)", type: "text", required: true },
      {
        key: "industry",
        label: "Industry",
        type: "select",
        options: [
          "technology",
          "manufacturing",
          "healthcare",
          "hospitality",
          "professional",
          "family_office",
        ],
        required: true,
      },
      { key: "quoteEn", label: "Quote (EN)", type: "textarea", required: true },
      { key: "quoteFa", label: "Quote (FA)", type: "textarea", required: true },
      { key: "outcomeMetricEn", label: "Outcome Metric (EN)", type: "text" },
      { key: "outcomeMetricFa", label: "Outcome Metric (FA)", type: "text" },
      { key: "caseChallengeEn", label: "Challenge (EN)", type: "textarea" },
      { key: "caseChallengeFa", label: "Challenge (FA)", type: "textarea" },
      { key: "caseResultEn", label: "Result (EN)", type: "textarea" },
      { key: "caseResultFa", label: "Result (FA)", type: "textarea" },
      { key: "serviceSlug", label: "Related Service Slug", type: "text" },
      { key: "sortOrder", label: "Sort Order", type: "number" },
      { key: "featured", label: "Featured", type: "boolean" },
      { key: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    slug: "article_category",
    labelEn: "Article Categories",
    labelFa: "دسته‌های مقالات",
    sort: "sortOrder",
    titleField: "nameEn",
    subtitleField: "slug",
    canCreate: true,
    fields: [
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "nameEn", label: "Name (EN)", type: "text", required: true },
      { key: "nameFa", label: "Name (FA)", type: "text", required: true },
      { key: "descriptionEn", label: "Description (EN)", type: "textarea" },
      { key: "descriptionFa", label: "Description (FA)", type: "textarea" },
      { key: "sortOrder", label: "Sort Order", type: "number" },
      { key: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    slug: "article",
    labelEn: "Insights & Articles",
    labelFa: "مقالات و تحلیل‌ها",
    sort: "-publishedDate",
    titleField: "titleEn",
    subtitleField: "publishedDate",
    canCreate: true,
    fields: [
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "titleEn", label: "Title (EN)", type: "text", required: true },
      { key: "titleFa", label: "Title (FA)", type: "text", required: true },
      { key: "excerptEn", label: "Excerpt (EN)", type: "textarea", required: true },
      { key: "excerptFa", label: "Excerpt (FA)", type: "textarea", required: true },
      { key: "bodyEn", label: "Body (EN, supports ## Headings & - bullets)", type: "textarea", required: true },
      { key: "bodyFa", label: "Body (FA, supports ## Headings & - bullets)", type: "textarea", required: true },
      { key: "categorySlug", label: "Category Slug", type: "text", required: true },
      { key: "authorNameEn", label: "Author Name (EN)", type: "text", required: true },
      { key: "authorNameFa", label: "Author Name (FA)", type: "text", required: true },
      { key: "authorRoleEn", label: "Author Role (EN)", type: "text" },
      { key: "authorRoleFa", label: "Author Role (FA)", type: "text" },
      { key: "publishedDate", label: "Published Date (YYYY-MM-DD)", type: "text", required: true },
      { key: "readingMinutes", label: "Reading Minutes", type: "number" },
      { key: "imageKey", label: "Image Key", type: "select", options: EDITORIAL_ASSET_KEYS },
      { key: "featured", label: "Featured", type: "boolean" },
      { key: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    slug: "faq_item",
    labelEn: "FAQs",
    labelFa: "پرسش‌های متداول",
    sort: "sortOrder",
    titleField: "questionEn",
    subtitleField: "category",
    canCreate: true,
    fields: [
      { key: "questionEn", label: "Question (EN)", type: "text", required: true },
      { key: "questionFa", label: "Question (FA)", type: "text", required: true },
      { key: "answerEn", label: "Answer (EN)", type: "textarea", required: true },
      { key: "answerFa", label: "Answer (FA)", type: "textarea", required: true },
      {
        key: "category",
        label: "Category",
        type: "select",
        options: ["general", "bookkeeping", "tax", "advisory", "onboarding", "fees"],
        required: true,
      },
      { key: "serviceSlug", label: "Related Service Slug", type: "text" },
      { key: "sortOrder", label: "Sort Order", type: "number" },
      { key: "featured", label: "Featured", type: "boolean" },
      { key: "published", label: "Published", type: "boolean" },
    ],
  },
  {
    slug: "firm_metric",
    labelEn: "Practice Metrics",
    labelFa: "آمار و افتخارات",
    sort: "sortOrder",
    titleField: "labelEn",
    subtitleField: "valueEn",
    canCreate: true,
    fields: [
      { key: "labelEn", label: "Label (EN)", type: "text", required: true },
      { key: "labelFa", label: "Label (FA)", type: "text", required: true },
      { key: "valueEn", label: "Value (EN)", type: "text", required: true },
      { key: "valueFa", label: "Value (FA)", type: "text", required: true },
      { key: "contextEn", label: "Context (EN)", type: "text" },
      { key: "contextFa", label: "Context (FA)", type: "text" },
      {
        key: "category",
        label: "Category",
        type: "select",
        options: ["stat", "credential"],
        required: true,
      },
      { key: "sortOrder", label: "Sort Order", type: "number" },
      { key: "published", label: "Published", type: "boolean" },
    ],
  },
];

function StaffLoginCard({ onAuthenticated }) {
  const { lang } = useSite();
  const t = useCopy(lang);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState("phone");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    if (!phone.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      await requestAdminOtp(phone.trim());
      setStep("code");
      toast.success(lang === "fa" ? "کد تأیید ارسال شد" : "Verification code sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : t.states.errorHint);
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!code.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      await verifyAdminOtp(phone.trim(), code.trim());
      toast.success(lang === "fa" ? "ورود موفق بود" : "Signed in to Studio");
      onAuthenticated();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.states.errorHint);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-7 sm:p-9">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-subtle text-primary">
          <Lock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-foreground">
            {t.dashboard.loginHeading}
          </h1>
          <p className="font-mono text-[11px] text-muted-foreground">
            {SITE_ADMIN_LOGIN_PATH}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {t.dashboard.loginBody}
      </p>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-lg p-3.5 text-xs"
          style={{ backgroundColor: "var(--error-bg)", color: "var(--error-ink)" }}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {step === "phone" ? (
        <form onSubmit={handleRequestOtp} className="mt-6 space-y-4">
          <div>
            <label htmlFor="staff-phone" className="mb-1.5 block text-sm font-medium text-foreground">
              {t.dashboard.phoneLabel}
            </label>
            <input
              id="staff-phone"
              type="tel"
              dir="ltr"
              required
              placeholder={lang === "fa" ? "شماره موبایل مجاز" : "Authorized mobile number"}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="pressable inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-92 disabled:opacity-60"
          >
            {busy ? t.contactPage.submitting : t.dashboard.sendOtp}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
          <div>
            <label htmlFor="staff-otp" className="mb-1.5 block text-sm font-medium text-foreground">
              {t.dashboard.otpLabel}
            </label>
            <input
              id="staff-otp"
              type="text"
              dir="ltr"
              inputMode="numeric"
              required
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="h-11 w-full rounded-lg border border-input bg-background px-3.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="pressable inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-92 disabled:opacity-60"
          >
            {busy ? t.contactPage.submitting : t.dashboard.verifyOtp}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep("phone");
              setCode("");
            }}
            className="w-full cursor-pointer text-center text-xs text-muted-foreground hover:text-foreground"
          >
            {t.dashboard.cancel}
          </button>
        </form>
      )}
    </div>
  );
}

function CollectionManager({ collection }) {
  const { lang, isRtl, formatDate } = useSite();
  const t = useCopy(lang);

  const listQuery = useEntityList(collection.slug, {
    sort: collection.sort,
    limit: 50,
  });
  const entityMut = useEntityMutation(collection.slug);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({});
  const [saveError, setSaveError] = useState("");

  const records = listQuery.data ?? [];

  const rowId = (row) => String(row._id || row.id || "");

  const openCreate = () => {
    const initial = {};
    for (const f of collection.fields) {
      if (f.type === "boolean") initial[f.key] = f.key === "published";
      else if (f.type === "number") initial[f.key] = f.key === "sortOrder" ? records.length + 1 : 0;
      else if (f.type === "select") initial[f.key] = f.options?.[0] ?? "";
      else initial[f.key] = "";
    }
    setEditingId(null);
    setDraft(initial);
    setSaveError("");
    setDialogOpen(true);
  };

  const openEdit = (row) => {
    const populated = {};
    for (const f of collection.fields) {
      const val = row[f.key];
      if (f.type === "array") {
        populated[f.key] = Array.isArray(val) ? val.join("\n") : String(val ?? "");
      } else if (f.type === "boolean") {
        populated[f.key] = Boolean(val);
      } else {
        populated[f.key] = val ?? "";
      }
    }
    setEditingId(rowId(row));
    setDraft(populated);
    setSaveError("");
    setDialogOpen(true);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaveError("");
    const payload = {};
    for (const f of collection.fields) {
      const val = draft[f.key];
      if (f.type === "array") {
        payload[f.key] = String(val || "")
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean);
      } else if (f.type === "number") {
        if (val !== "" && val !== null && val !== undefined) {
          payload[f.key] = Number(val);
        }
      } else if (f.type === "boolean") {
        payload[f.key] = Boolean(val);
      } else {
        payload[f.key] = String(val ?? "").trim();
      }
    }

    try {
      if (editingId) {
        await entityMut.mutateAsync({ action: "update", id: editingId, data: payload });
        toast.success(lang === "fa" ? "رکورد به‌روزرسانی شد" : "Record updated");
      } else {
        await entityMut.mutateAsync({ action: "create", data: payload });
        toast.success(lang === "fa" ? "رکورد جدید ایجاد شد" : "Record created");
      }
      setDialogOpen(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : t.states.errorHint);
    }
  };

  const handleDelete = async (id) => {
    if (typeof window !== "undefined" && !window.confirm(t.dashboard.deleteConfirm)) {
      return;
    }
    try {
      await entityMut.mutateAsync({ action: "delete", id });
      toast.success(lang === "fa" ? "رکورد حذف شد" : "Record deleted");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.states.errorHint);
    }
  };

  const togglePublished = async (row) => {
    try {
      await entityMut.mutateAsync({
        action: "update",
        id: rowId(row),
        data: { published: !row.published },
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.states.errorHint);
    }
  };

  const saving = entityMut.isPending;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {lang === "fa" ? collection.labelFa : collection.labelEn}
          </h2>
          <p className="font-mono text-xs text-muted-foreground">
            model: {collection.slug} · {records.length}
          </p>
        </div>
        {collection.canCreate && (
          <button
            type="button"
            onClick={openCreate}
            className="pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-92"
          >
            <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>{t.dashboard.addRecord}</span>
          </button>
        )}
      </div>

      {listQuery.isLoading ? (
        <RowsSkeleton count={4} />
      ) : listQuery.isError ? (
        <ErrorNotice error={listQuery.error} onRetry={listQuery.refetch} />
      ) : records.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center text-sm text-muted-foreground">
          {t.dashboard.noRecords}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[600px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-border bg-subtle/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3.5 text-start">{lang === "fa" ? "عنوان" : "Record"}</th>
                <th className="px-5 py-3.5 text-start">{lang === "fa" ? "جزئیات" : "Details"}</th>
                <th className="px-5 py-3.5 text-start">{lang === "fa" ? "وضعیت" : "State"}</th>
                <th className="px-5 py-3.5 text-end">{lang === "fa" ? "عملیات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {records.map((row) => (
                <tr key={rowId(row)} className="hover:bg-subtle/30">
                  <td className="px-5 py-4 font-medium text-foreground">
                    {row[collection.titleField] || row.slug || rowId(row)}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {row[collection.subtitleField] ||
                      (row.createdAt ? formatDate(row.createdAt) : "")}
                  </td>
                  <td className="px-5 py-4">
                    {"published" in row ? (
                      <button
                        type="button"
                        onClick={() => togglePublished(row)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium"
                        style={
                          row.published
                            ? { backgroundColor: "var(--success-bg)", color: "var(--success-ink)" }
                            : { backgroundColor: "var(--subtle)", color: "var(--muted-foreground)" }
                        }
                      >
                        <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        <span>{row.published ? t.dashboard.published : t.dashboard.draft}</span>
                      </button>
                    ) : (
                      <span
                        className="inline-block rounded-md px-2.5 py-1 font-mono text-xs"
                        style={{ backgroundColor: "var(--brand-soft)", color: "var(--brand-soft-ink)" }}
                      >
                        {row.status || "new"}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-end">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Edit"
                        onClick={() => openEdit(row)}
                        className="pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-subtle"
                      >
                        <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete"
                        onClick={() => handleDelete(rowId(row))}
                        className="pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-subtle hover:text-foreground"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto border-border bg-card text-foreground">
          <div dir={isRtl ? "rtl" : "ltr"} className="space-y-5">
            <DialogHeader className="text-start">
              <DialogTitle className="text-xl font-semibold text-foreground">
                {editingId
                  ? `${lang === "fa" ? "ویرایش" : "Edit"} · ${collection.slug}`
                  : `${t.dashboard.addRecord} · ${collection.slug}`}
              </DialogTitle>
            </DialogHeader>

            {saveError && (
              <div
                role="alert"
                className="rounded-lg p-3.5 text-xs"
                style={{ backgroundColor: "var(--error-bg)", color: "var(--error-ink)" }}
              >
                {saveError}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              {collection.fields.map((field) => (
                <div key={field.key}>
                  {field.type === "boolean" ? (
                    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
                      <input
                        type="checkbox"
                        checked={Boolean(draft[field.key])}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, [field.key]: e.target.checked }))
                        }
                        className="h-4 w-4 rounded border-input accent-[color:var(--primary)]"
                      />
                      <span>{field.label}</span>
                    </label>
                  ) : (
                    <>
                      <label
                        htmlFor={`field-${field.key}`}
                        className="mb-1 block text-xs font-medium text-muted-foreground"
                      >
                        {field.label}
                        {field.required ? " *" : ""}
                      </label>
                      {field.type === "textarea" || field.type === "array" ? (
                        <textarea
                          id={`field-${field.key}`}
                          rows={3}
                          required={field.required}
                          value={draft[field.key] ?? ""}
                          onChange={(e) =>
                            setDraft((p) => ({ ...p, [field.key]: e.target.value }))
                          }
                          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      ) : field.type === "select" ? (
                        <select
                          id={`field-${field.key}`}
                          required={field.required}
                          value={draft[field.key] ?? ""}
                          onChange={(e) =>
                            setDraft((p) => ({ ...p, [field.key]: e.target.value }))
                          }
                          className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          {(field.options || []).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={`field-${field.key}`}
                          type={field.type === "number" ? "number" : "text"}
                          required={field.required}
                          value={draft[field.key] ?? ""}
                          onChange={(e) =>
                            setDraft((p) => ({ ...p, [field.key]: e.target.value }))
                          }
                          className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                      )}
                    </>
                  )}
                </div>
              ))}

              <div className="flex justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  className="pressable inline-flex h-10 cursor-pointer items-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-subtle"
                >
                  {t.dashboard.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="pressable inline-flex h-10 cursor-pointer items-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-92 disabled:opacity-60"
                >
                  {saving ? t.contactPage.submitting : t.dashboard.saveRecord}
                </button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Dashboard() {
  const { lang } = useSite();
  const t = useCopy(lang);
  const [authed, setAuthed] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(getAuthHeaders().Authorization || hasAuthToken()),
  );
  const [activeSlug, setActiveSlug] = useState(COLLECTIONS[0].slug);

  const activeCollection = useMemo(
    () => COLLECTIONS.find((c) => c.slug === activeSlug) ?? COLLECTIONS[0],
    [activeSlug],
  );

  const handleSignOut = () => {
    clearAuthToken();
    setAuthed(false);
    toast.success(t.dashboard.signOut);
  };

  return (
    <main className="py-14 sm:py-20">
      <SeoHead title={t.dashboard.seoTitle} description={t.dashboard.subtitle} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!authed ? (
          <StaffLoginCard onAuthenticated={() => setAuthed(true)} />
        ) : (
          <div className="space-y-10">
            <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {t.nav.dashboard}
                </p>
                <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
                  {t.dashboard.headline}
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                  {t.dashboard.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-subtle"
              >
                <LogOut className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.dashboard.signOut}</span>
              </button>
            </header>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <nav aria-label="Collections" className="flex flex-wrap gap-1.5 lg:col-span-3 lg:flex-col">
                {COLLECTIONS.map((col) => {
                  const active = col.slug === activeSlug;
                  return (
                    <button
                      key={col.slug}
                      type="button"
                      onClick={() => setActiveSlug(col.slug)}
                      className={cn(
                        "cursor-pointer rounded-lg px-3.5 py-2.5 text-start text-sm font-medium transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-subtle hover:text-foreground",
                      )}
                    >
                      {lang === "fa" ? col.labelFa : col.labelEn}
                    </button>
                  );
                })}
              </nav>

              <div className="lg:col-span-9">
                <CollectionManager key={activeCollection.slug} collection={activeCollection} />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
