import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  EyeOff,
  FolderKanban,
  Globe,
  Image as ImageIcon,
  Inbox,
  Layers,
  Loader2,
  LogOut,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { getClient, isHosted, resetClient, TOKEN_STORAGE_KEY } from "@/lib/joorchin-sdk";
import { img, numText, text } from "@/site/shared";
import { DASHBOARD_CATEGORIES, MODEL_META, SITE_IMAGE_SLOTS, slotLabel } from "@/features/dashboard/schema";
import EntityModal from "@/features/dashboard/EntityModal";

const CATEGORY_ICONS = {
  portfolio: FolderKanban,
  curtains: Layers,
  studio: Sparkles,
  inquiries: Inbox,
};

export default function Dashboard() {
  const { locale, setLocale } = useLang();
  const isFa = locale === "fa";
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [authState, setAuthState] = useState(() => (isHosted ? "checking" : "unauth"));
  const [user, setUser] = useState(null);
  const [activeCat, setActiveCat] = useState(DASHBOARD_CATEGORIES[0].id);
  const [openCats, setOpenCats] = useState(() => ({ [DASHBOARD_CATEGORIES[0].id]: true }));
  const [activeModel, setActiveModel] = useState(DASHBOARD_CATEGORIES[0].models[0]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // "all" | "published" | "draft"
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    let active = true;
    if (!isHosted) return undefined;
    getClient()
      .then((client) => client.auth.me())
      .then((me) => {
        if (!active) return;
        setUser(me?.user || me || null);
        setAuthState("ready");
      })
      .catch(() => {
        if (!active) return;
        setAuthState("unauth");
        navigate("/dashboard/login", { replace: true });
      });
    return () => { active = false; };
  }, [navigate]);

  const meta = MODEL_META[activeModel];
  const category = DASHBOARD_CATEGORIES.find((c) => c.id === activeCat) || DASHBOARD_CATEGORIES[0];

  const { data: rows = [], isLoading, isFetching, refetch, error: loadError } = useQuery({
    queryKey: ["dashboard", "entities", activeModel],
    enabled: authState === "ready",
    queryFn: async () => {
      const client = await getClient();
      const list = await client.entities[activeModel].list("-updated_at", 200);
      return Array.isArray(list) ? list : [];
    },
  });

  const publishedCount = useMemo(
    () => rows.filter((r) => r.published !== false).length,
    [rows],
  );
  const draftCount = rows.length - publishedCount;
  const publishedPct = rows.length ? Math.round((publishedCount / rows.length) * 100) : 0;

  const siteImageCards = useMemo(() => {
    if (activeModel !== "site_image") return [];
    const byKey = new Map(rows.map((r) => [r.key, r]));
    const q = search.trim().toLowerCase();
    return SITE_IMAGE_SLOTS.map((slot) => ({ slot, row: byKey.get(slot.key) || null })).filter(({ slot, row }) => {
      const isPub = row ? row.published !== false : false;
      if (statusFilter === "published" && (!row || !isPub)) return false;
      if (statusFilter === "draft" && row && isPub) return false;
      if (!q) return true;
      return `${slot.key} ${slot.fa} ${slot.en} ${slot.where.fa} ${slot.where.en}`.toLowerCase().includes(q);
    });
  }, [activeModel, rows, search, statusFilter]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((row) => {
      if (!meta.readOnly) {
        const isPub = row.published !== false;
        if (statusFilter === "published" && !isPub) return false;
        if (statusFilter === "draft" && isPub) return false;
      }
      if (!q) return true;
      return JSON.stringify(row).toLowerCase().includes(q);
    });
  }, [rows, search, statusFilter, meta.readOnly]);

  const toggleCategory = (cat) => {
    setOpenCats((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }));
  };

  const selectModel = (catId, model) => {
    setActiveCat(catId);
    setOpenCats((prev) => ({ ...prev, [catId]: true }));
    setActiveModel(model);
    setSearch("");
    setStatusFilter("all");
    setConfirmDeleteId(null);
    setActionError("");
  };

  const invalidateModel = async () => {
    await queryClient.invalidateQueries({ queryKey: ["dashboard", "entities", activeModel] });
    await queryClient.invalidateQueries({ queryKey: ["joorchin", "sdk"] });
  };

  const handleSave = async (payload) => {
    const client = await getClient();
    if (editingItem?._id) {
      await client.entities[activeModel].update(editingItem._id, payload);
    } else {
      await client.entities[activeModel].create(payload);
    }
    await invalidateModel();
  };

  const handleTogglePublished = async (row) => {
    setActionError("");
    try {
      const client = await getClient();
      await client.entities[activeModel].update(row._id, { published: !row.published });
      await invalidateModel();
    } catch (err) {
      setActionError(err?.message || (isFa ? "تغییر وضعیت ناموفق بود" : "Could not update status"));
    }
  };

  const handleDelete = async (row) => {
    setActionError("");
    try {
      const client = await getClient();
      await client.entities[activeModel].delete(row._id);
      setConfirmDeleteId(null);
      await invalidateModel();
    } catch (err) {
      setActionError(err?.message || (isFa ? "حذف ناموفق بود" : "Could not delete item"));
    }
  };

  const handleLogout = async () => {
    try {
      const client = await getClient();
      await client.auth.logout();
    } catch {
      /* ignore */
    }
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    resetClient();
    navigate("/dashboard/login", { replace: true });
  };

  if (authState === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4EFE6]">
        <Loader2 className="h-7 w-7 animate-spin text-[#8C5A3C]" />
      </div>
    );
  }

  if (authState === "unauth") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F4EFE6] px-4 text-center">
        <p className="text-sm text-[#6D6257]">
          {isFa ? "برای دسترسی به داشبورد باید وارد شوید" : "Please sign in to access the dashboard"}
        </p>
        <Link
          to="/dashboard/login"
          className="inline-flex min-h-[42px] cursor-pointer items-center rounded-xl bg-[#8C5A3C] px-6 py-2 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97]"
        >
          {isFa ? "ورود به پنل" : "Go to login"}
        </Link>
      </div>
    );
  }

  const btnSecondary =
    "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFD6C9] bg-white px-3.5 py-1.5 text-xs font-medium text-[#3D342B] transition-[transform,background-color,border-color] duration-150 ease-out hover:border-[#C8B9A6] hover:bg-[#FAF7F2] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/25";

  return (
    <div className="flex min-h-screen bg-[#F4EFE6] text-[#1D1815]">
      {/* Dark Espresso Architectural Sidebar (Desktop) */}
      <aside className="hidden w-[272px] shrink-0 flex-col justify-between bg-[#1D1815] text-[#F5EFE6] lg:flex">
        <div className="p-5 space-y-6">
          {/* Brand Header */}
          <div className="flex items-center gap-3 border-b border-white/10 pb-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8C5A3C] text-sm font-semibold text-white shadow-xs">
              DH
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {isFa ? "دانژه هوم" : "Danjeh Home"}
              </p>
              <p className="truncate text-xs text-[#9E9082]">
                {isFa ? "استودیو مدیریت محتوا" : "Content Studio"}
              </p>
            </div>
          </div>

          {/* Categorized Navigation */}
          <nav className="space-y-5" aria-label={isFa ? "بخش‌های داشبورد" : "Dashboard sections"}>
            {DASHBOARD_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || FolderKanban;
              const isActiveCat = cat.id === activeCat;
              const isOpen = Boolean(openCats[cat.id]);
              return (
                <div key={cat.id} className="space-y-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleCategory(cat)}
                    className={`flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 text-start text-xs font-medium transition-colors duration-150 ease-out hover:bg-white/[0.05] ${
                      isActiveCat ? "text-[#E0B79A]" : "text-[#9E9082] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex w-4 shrink-0 justify-center">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <span>{isFa ? cat.label.fa : cat.label.en}</span>
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out ${isOpen ? "rotate-180" : ""}`}
                      strokeWidth={1.75}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-1 ps-2 pt-0.5">
                        {cat.models.map((mKey) => {
                          const m = MODEL_META[mKey];
                          const selected = activeModel === mKey;
                          return (
                            <button
                              key={mKey}
                              type="button"
                              tabIndex={isOpen ? 0 : -1}
                              onClick={() => selectModel(cat.id, mKey)}
                              className={`flex h-9 w-full cursor-pointer items-center justify-between rounded-xl px-3 text-start text-xs transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B79A]/40 ${
                                selected
                                  ? "bg-[#8C5A3C] font-medium text-white shadow-xs"
                                  : "text-[#C9BEB1] hover:bg-white/[0.06] hover:text-white"
                              }`}
                            >
                              <span>{isFa ? m.label.fa : m.label.en}</span>
                              {selected ? <span className="h-1.5 w-1.5 rounded-full bg-white/90" /> : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>
        </div>

        {/* User Footer */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.05] p-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-white">
                {user?.name || (isFa ? "مدیر استودیو" : "Studio Admin")}
              </p>
              <p className="truncate text-[11px] tabular-nums text-[#9E9082]" dir="ltr">
                {user?.phoneNumber || ""}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title={isFa ? "خروج" : "Sign out"}
              aria-label={isFa ? "خروج" : "Sign out"}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#C9BEB1] transition-colors duration-150 ease-out hover:bg-red-500/20 hover:text-red-300"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="border-b border-[#E5DDD0] bg-white/90 backdrop-blur-xs">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
            <div className="flex items-center gap-2.5 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8C5A3C] text-xs font-semibold text-white">
                DH
              </div>
              <span className="text-sm font-medium text-[#1D1815]">
                {isFa ? "داشبورد دانژه هوم" : "Danjeh Dashboard"}
              </span>
            </div>
            <div className="hidden items-center gap-2 text-xs text-[#7B6F63] lg:flex">
              <span>{isFa ? category.label.fa : category.label.en}</span>
              <span>/</span>
              <span className="font-medium text-[#1D1815]">{isFa ? meta.label.fa : meta.label.en}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLocale(isFa ? "en" : "fa")}
                className={btnSecondary}
              >
                <Globe className="h-3.5 w-3.5 text-[#8C5A3C]" strokeWidth={1.75} />
                {isFa ? "EN" : "فارسی"}
              </button>
              <Link to="/" className={btnSecondary}>
                <ExternalLink className="h-3.5 w-3.5 text-[#8C5A3C]" strokeWidth={1.75} />
                {isFa ? "مشاهده سایت" : "View site"}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFD6C9] bg-white px-3 py-1.5 text-xs font-medium text-[#6D6257] transition-colors duration-150 ease-out hover:border-red-200 hover:bg-red-50 hover:text-red-700 lg:hidden"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
                {isFa ? "خروج" : "Sign out"}
              </button>
            </div>
          </div>

          {/* Mobile Category & Model Bar */}
          <div className="border-t border-[#EFE9DF] px-4 py-2.5 lg:hidden">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {DASHBOARD_CATEGORIES.flatMap((c) =>
                c.models.map((mKey) => {
                  const selected = activeModel === mKey;
                  return (
                    <button
                      key={mKey}
                      type="button"
                      onClick={() => selectModel(c.id, mKey)}
                      className={`shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-out ${
                        selected ? "bg-[#8C5A3C] text-white" : "bg-[#F4EFE6] text-[#5D5247]"
                      }`}
                    >
                      {isFa ? MODEL_META[mKey].label.fa : MODEL_META[mKey].label.en}
                    </button>
                  );
                }),
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-8 sm:py-8">
          {/* Page Hero Header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-medium tracking-tight text-[#1D1815]">
                {isFa ? meta.label.fa : meta.label.en}
              </h1>
              <p className="mt-1 text-sm text-[#6D6257]">
                {isFa ? meta.desc.fa : meta.desc.en}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={() => refetch()} className={btnSecondary}>
                <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin text-[#8C5A3C]" : ""}`} strokeWidth={1.75} />
                {isFa ? "به‌روزرسانی" : "Refresh"}
              </button>
              {!meta.readOnly ? (
                <button
                  type="button"
                  onClick={() => { setEditingItem(null); setModalOpen(true); }}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-[#8C5A3C] px-4.5 py-2 text-xs font-medium text-white shadow-xs transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/40"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  {isFa ? `افزودن ${meta.singular.fa}` : `Add ${meta.singular.en}`}
                </button>
              ) : null}
            </div>
          </div>

          {/* KPI Summary Strip */}
          {!meta.readOnly ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs">
                <span className="text-xs font-medium text-[#7B6F63]">{isFa ? "کل موارد" : "Total items"}</span>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-semibold tabular-nums text-[#1D1815]">
                    {numText(rows.length, locale)}
                  </span>
                  <span className="rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-[11px] font-medium text-[#8C5A3C]">
                    {isFa ? meta.label.fa : meta.label.en}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#7B6F63]">{isFa ? "فعال در سایت" : "Live on site"}</span>
                  <span className="text-xs font-medium tabular-nums text-emerald-700">{numText(publishedPct, locale)}%</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-semibold tabular-nums text-emerald-700">
                    {numText(publishedCount, locale)}
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE9DF]">
                  <div className="h-full rounded-full bg-emerald-600 transition-[width] duration-300 ease-out" style={{ width: `${publishedPct}%` }} />
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs">
                <span className="text-xs font-medium text-[#7B6F63]">{isFa ? "پیش‌نویس / مخفی" : "Drafts / Hidden"}</span>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-semibold tabular-nums text-[#5D5247]">
                    {numText(draftCount, locale)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#8E8073]">
                    <EyeOff className="h-3.5 w-3.5" strokeWidth={1.6} />
                    {isFa ? "نمایش داده نمی‌شود" : "Not public"}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs">
              <span className="text-xs font-medium text-[#7B6F63]">{isFa ? "کل درخواست‌های ثبت‌شده" : "Total customer inquiries"}</span>
              <div className="mt-1 text-2xl font-semibold tabular-nums text-[#1D1815]">
                {numText(rows.length, locale)}
              </div>
            </div>
          )}

          {/* Search & Status Filter Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[240px] flex-1">
              <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#9E9082]" strokeWidth={1.75} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isFa ? "جستجو در عنوان، توضیحات یا شناسه" : "Search by title, description, or slug"}
                className="w-full rounded-xl border border-[#DFD6C9] bg-white py-2.5 ps-10 pe-4 text-sm text-[#1D1815] placeholder:text-[#A39689] transition-colors duration-150 ease-out focus:border-[#8C5A3C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/20"
              />
            </div>

            {!meta.readOnly ? (
              <div className="inline-flex rounded-xl border border-[#DFD6C9] bg-white p-1">
                {[
                  { id: "all", fa: "همه", en: "All" },
                  { id: "published", fa: "منتشرشده", en: "Published" },
                  { id: "draft", fa: "پیش‌نویس", en: "Drafts" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-out ${
                      statusFilter === tab.id ? "bg-[#1D1815] text-white" : "text-[#6D6257] hover:text-[#1D1815]"
                    }`}
                  >
                    {isFa ? tab.fa : tab.en}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {actionError || loadError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700" role="alert">
              {actionError || loadError?.message}
            </div>
          ) : null}

          {/* Content Area */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#E5DDD0] bg-white py-20">
              <Loader2 className="h-7 w-7 animate-spin text-[#8C5A3C]" />
              <p className="text-xs text-[#7B6F63]">{isFa ? "در حال دریافت اطلاعات..." : "Loading records..."}</p>
            </div>
          ) : activeModel === "site_image" ? (
            siteImageCards.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D3C7B6] bg-white/70 py-14 text-center px-4">
                <p className="text-sm font-medium text-[#1D1815]">
                  {isFa ? "جایگاهی با این فیلتر پیدا نشد" : "No image slots match this filter"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {siteImageCards.map(({ slot, row }) => {
                  const confirming = row && confirmDeleteId === row._id;
                  return (
                    <div
                      key={slot.key}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs transition-[border-color,box-shadow] duration-150 ease-out hover:border-[#C89B7B] hover:shadow-sm"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DF]">
                        {row?.image ? (
                          <img src={img(row.image)} alt={row.alt || slot.key} className="h-full w-full object-cover" loading="lazy" />
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-[#9E9082]">
                            <ImageIcon className="h-7 w-7" strokeWidth={1.4} />
                            <span className="text-[11px] font-medium">
                              {isFa ? "هنوز عکسی آپلود نشده" : "No photo uploaded yet"}
                            </span>
                          </div>
                        )}
                        {row ? (
                          <span className="absolute top-2.5 start-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#1D1815] shadow-xs">
                            <span className="h-2 w-2 rounded-full bg-emerald-600" />
                            {isFa ? "ثبت‌شده" : "Active"}
                          </span>
                        ) : (
                          <span className="absolute top-2.5 start-2.5 inline-flex items-center gap-1.5 rounded-full bg-amber-50/95 px-2.5 py-1 text-[11px] font-medium text-amber-800 shadow-xs">
                            <span className="h-2 w-2 rounded-full bg-amber-500" />
                            {isFa ? "خالی" : "Empty"}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1D1815]">{slotLabel(slot.key, locale)}</p>
                          <p className="mt-1 text-xs text-[#6D6257]">{isFa ? slot.where.fa : slot.where.en}</p>
                        </div>
                        <div className="flex items-center justify-end gap-1.5 border-t border-[#F3EDE3] pt-3">
                          {!row ? (
                            <button
                              type="button"
                              onClick={() => { setEditingItem({ key: slot.key, published: true }); setModalOpen(true); }}
                              className="inline-flex min-h-[34px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#8C5A3C] px-3 py-1.5 text-xs font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97]"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                              {isFa ? "آپلود عکس برای این بخش" : "Upload photo"}
                            </button>
                          ) : confirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleDelete(row)}
                                className="min-h-[32px] cursor-pointer rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-red-700 active:scale-[0.97]"
                              >
                                {isFa ? "تایید حذف" : "Confirm"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[32px] cursor-pointer rounded-lg px-2.5 py-1 text-xs text-[#6D6257] hover:bg-[#F4EFE6]"
                              >
                                {isFa ? "لغو" : "Cancel"}
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => { setEditingItem(row); setModalOpen(true); }}
                                className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#3D342B] transition-[transform,background-color,border-color] duration-150 ease-out hover:border-[#8C5A3C] hover:bg-white active:scale-[0.97]"
                              >
                                <Pencil className="h-3.5 w-3.5 text-[#8C5A3C]" strokeWidth={1.75} />
                                {isFa ? "تغییر عکس" : "Replace"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(row._id)}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#9E9082] transition-colors duration-150 ease-out hover:bg-red-50 hover:text-red-600"
                                aria-label={isFa ? "حذف" : "Delete"}
                              >
                                <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : filteredRows.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D3C7B6] bg-white/70 py-16 text-center px-4">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4EFE6] text-[#8C5A3C]">
                <ImageIcon className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <p className="text-sm font-medium text-[#1D1815]">
                {search || statusFilter !== "all"
                  ? (isFa ? "نتیجه‌ای با این فیلتر پیدا نشد" : "No items match your current filter")
                  : (isFa ? "هنوز موردی در این بخش ثبت نشده است" : "No items in this section yet")}
              </p>
              <p className="mt-1 text-xs text-[#7B6F63]">
                {isFa ? "با کلیک روی دکمه زیر اولین مورد را اضافه کنید." : "Click below to create your first entry."}
              </p>
              {!meta.readOnly && !search && statusFilter === "all" ? (
                <button
                  type="button"
                  onClick={() => { setEditingItem(null); setModalOpen(true); }}
                  className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#8C5A3C] px-5 py-2 text-xs font-medium text-white shadow-xs transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  {isFa ? `افزودن ${meta.singular.fa}` : `Create ${meta.singular.en}`}
                </button>
              ) : null}
            </div>
          ) : activeModel === "consult_request" ? (
            <div className="space-y-3">
              {filteredRows.map((row) => (
                <div key={row._id} className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs transition-colors duration-150 ease-out hover:border-[#C8B9A6]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4EFE6] text-xs font-semibold text-[#8C5A3C]">
                        {String(row.name || "?").slice(0, 1)}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-[#1D1815]">{row.name}</span>
                          <span className="rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-[11px] font-medium text-[#8C5A3C]">{row.kind}</span>
                          {row.subject ? <span className="text-xs text-[#7B6F63]">· {row.subject}</span> : null}
                        </div>
                      </div>
                    </div>
                    <a
                      href={`tel:${row.phone}`}
                      dir="ltr"
                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#8C5A3C] px-3.5 py-1.5 text-xs font-medium tabular-nums text-white transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97]"
                    >
                      <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {row.phone}
                    </a>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4036]">{row.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2 border-t border-[#F3EDE3] pt-3 text-xs text-[#7B6F63]">
                    {row.location ? <span className="rounded-lg bg-[#FAF7F2] px-2.5 py-1">{isFa ? "موقعیت:" : "Location:"} {row.location}</span> : null}
                    {row.area ? <span className="rounded-lg bg-[#FAF7F2] px-2.5 py-1">{isFa ? "متراژ:" : "Area:"} {row.area}</span> : null}
                    {row.budget ? <span className="rounded-lg bg-[#FAF7F2] px-2.5 py-1">{isFa ? "بودجه:" : "Budget:"} {row.budget}</span> : null}
                    {row.created_at ? (
                      <span className="ms-auto tabular-nums text-[#9E9082]">{new Date(row.created_at).toLocaleDateString(isFa ? "fa-IR" : "en-US")}</span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : activeModel === "site_image" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredRows.map((row) => {
                const isPublished = row.published !== false;
                const confirming = confirmDeleteId === row._id;
                return (
                  <div
                    key={row._id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs transition-[border-color,box-shadow] duration-150 ease-out hover:border-[#C89B7B] hover:shadow-sm"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DF]">
                      {row.image ? (
                        <img src={img(row.image)} alt={row.alt || row.key} className="h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[#A39689]">
                          <ImageIcon className="h-7 w-7" strokeWidth={1.5} />
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(row)}
                        className="absolute top-2.5 start-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#1D1815] shadow-xs backdrop-blur-xs transition-[transform,background-color] duration-150 ease-out hover:bg-white active:scale-[0.97]"
                      >
                        <span className={`h-2 w-2 rounded-full ${isPublished ? "bg-emerald-600" : "bg-stone-300"}`} />
                        {isPublished ? (isFa ? "فعال" : "Live") : (isFa ? "مخفی" : "Hidden")}
                      </button>
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                      <div>
                        <p className="text-sm font-medium text-[#1D1815]">{slotLabel(row.key, locale)}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#9E9082]" dir="ltr">{row.key}</p>
                      </div>
                      <div className="flex items-center justify-end gap-1.5 border-t border-[#F3EDE3] pt-3">
                        {confirming ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDelete(row)}
                              className="min-h-[32px] cursor-pointer rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-red-700 active:scale-[0.97]"
                            >
                              {isFa ? "تایید حذف" : "Confirm"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[32px] cursor-pointer rounded-lg px-2.5 py-1 text-xs text-[#6D6257] hover:bg-[#F4EFE6]"
                            >
                              {isFa ? "لغو" : "Cancel"}
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => { setEditingItem(row); setModalOpen(true); }}
                              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#3D342B] transition-[transform,background-color,border-color] duration-150 ease-out hover:border-[#8C5A3C] hover:bg-white active:scale-[0.97]"
                            >
                              <Pencil className="h-3.5 w-3.5 text-[#8C5A3C]" strokeWidth={1.75} />
                              {isFa ? "تغییر عکس" : "Replace"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(row._id)}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#9E9082] transition-colors duration-150 ease-out hover:bg-red-50 hover:text-red-600"
                              aria-label={isFa ? "حذف" : "Delete"}
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredRows.map((row) => {
                const displayTitle = text(row[meta.titleField], locale) || row.slug || row._id;
                const displaySub = meta.subtitleField ? text(row[meta.subtitleField], locale) : "";
                const thumb = meta.imageField ? row[meta.imageField] : null;
                const isPublished = row.published !== false;
                const confirming = confirmDeleteId === row._id;
                return (
                  <div
                    key={row._id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5DDD0] bg-white p-4 shadow-2xs transition-[border-color,box-shadow] duration-150 ease-out hover:border-[#C89B7B] hover:shadow-sm"
                  >
                    <div className="flex items-start gap-4">
                      {meta.imageField ? (
                        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#EFE9DF]">
                          {thumb ? (
                            <img src={img(thumb)} alt="" className="h-full w-full object-cover" loading="lazy" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[#A39689]">
                              <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
                            </div>
                          )}
                        </div>
                      ) : null}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-1 text-base font-medium text-[#1D1815]">{displayTitle}</h3>
                        </div>
                        {displaySub ? (
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6D6257]">{displaySub}</p>
                        ) : null}
                        {row.slug ? (
                          <p className="mt-1.5 font-mono text-[11px] text-[#9E9082]" dir="ltr">/{row.slug}</p>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F3EDE3] pt-3">
                      <button
                        type="button"
                        onClick={() => handleTogglePublished(row)}
                        className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out ${
                          isPublished
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "bg-[#F4EFE6] text-[#6D6257] hover:bg-[#E9E1D4]"
                        }`}
                      >
                        {isPublished ? <CheckCircle2 className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                        {isPublished ? (isFa ? "منتشرشده" : "Published") : (isFa ? "پیش‌نویس" : "Draft")}
                      </button>

                      <div className="flex items-center gap-1.5">
                        {confirming ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDelete(row)}
                              className="min-h-[32px] cursor-pointer rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-red-700 active:scale-[0.97]"
                            >
                              {isFa ? "تایید حذف" : "Confirm"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[32px] cursor-pointer rounded-lg border border-[#DFD6C9] px-2.5 py-1 text-xs text-[#6D6257] hover:bg-[#FAF7F2]"
                            >
                              {isFa ? "لغو" : "Cancel"}
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => { setEditingItem(row); setModalOpen(true); }}
                              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#DFD6C9] bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#3D342B] transition-[transform,background-color,border-color] duration-150 ease-out hover:border-[#8C5A3C] hover:bg-white active:scale-[0.97]"
                            >
                              <Pencil className="h-3.5 w-3.5 text-[#8C5A3C]" strokeWidth={1.75} />
                              {isFa ? "ویرایش" : "Edit"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(row._id)}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E5DDD0] bg-white text-[#9E9082] transition-colors duration-150 ease-out hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                              aria-label={isFa ? "حذف" : "Delete"}
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      <EntityModal
        key={`${activeModel}:${editingItem?._id || "new"}:${modalOpen}`}
        open={modalOpen}
        meta={meta}
        item={editingItem}
        locale={locale}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
