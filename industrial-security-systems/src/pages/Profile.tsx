import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  ChevronLeft,
  LayoutGrid,
  LogOut,
  MapPin,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { toFa } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { Logo } from "@/components/glyphs";
import { useShop } from "@/store/shop";

/* ---------------------------------- types ---------------------------------- */

type ProfileTab = "overview" | "orders" | "addresses" | "warranties" | "account";
type OrderFilter = "all" | "processing" | "delivered";

type Address = {
  id: number;
  title: string;
  type: string;
  province: string;
  city: string;
  fullAddress: string;
  plaque: string;
  unit: string;
  postalCode: string;
  recipient: string;
  phone: string;
  isDefault: boolean;
};

type OrderItem = {
  id: string;
  date: string;
  status: "processing" | "delivered";
  statusLabel: string;
  title: string;
  price: string;
  destination: string;
};

type WarrantyItem = {
  id: string;
  title: string;
  serial: string;
  validUntil: string;
  isNew?: boolean;
};

/* ------------------------------ initial data ------------------------------- */

const INITIAL_ADDRESSES: Address[] = [
  {
    id: 1,
    title: "دفتر مرکزی شرکت",
    type: "شرکت / دفتر کار",
    province: "تهران",
    city: "تهران",
    fullAddress: "خیابان ولیعصر، بالاتر از پارک ساعی، کوچه ۳۴، ساختمان مهندسان",
    plaque: "14",
    unit: "5",
    postalCode: "1516745811",
    recipient: "محمد رضایی",
    phone: "09123456789",
    isDefault: true,
  },
  {
    id: 2,
    title: "کارخانه و انبار مرکزی",
    type: "کارخانه / انبار",
    province: "تهران",
    city: "شهرک صنعتی شمس‌آباد",
    fullAddress: "بلوار بهارستان، گلستان چهارم، سوله شماره ۱۲",
    plaque: "12",
    unit: "-",
    postalCode: "1834156789",
    recipient: "علی کریمی (مسئول انبار)",
    phone: "09129876543",
    isDefault: false,
  },
  {
    id: 3,
    title: "منزل مسکونی",
    type: "منزل مسکونی",
    province: "تهران",
    city: "تهران",
    fullAddress: "سعادت‌آباد، بلوار فرهنگ، خیابان سرو شرقی",
    plaque: "28",
    unit: "3",
    postalCode: "1997713451",
    recipient: "محمد رضایی",
    phone: "09123456789",
    isDefault: false,
  },
];

const INITIAL_ORDERS: OrderItem[] = [
  {
    id: "IS-4041092",
    date: "۱۰ دی ۱۴۰۵",
    status: "processing",
    statusLabel: "در حال پردازش",
    title: "پکیج ۴ دوربین بالت تحت شبکه هایک‌ویژن ۴ مگاپیکسل + NVR",
    price: "۲۷,۸۰۰,۰۰۰ تومان",
    destination: "دفتر مرکزی شرکت (تهران)",
  },
  {
    id: "IS-4040815",
    date: "۱۸ آذر ۱۴۰۵",
    status: "delivered",
    statusLabel: "تحویل‌شده و نصب‌شده",
    title: "دوربین اسپیددام گردان داهوا ۲۵x زوم اپتیکال (۲ عدد)",
    price: "۴۷,۰۰۰,۰۰۰ تومان",
    destination: "کارخانه و انبار مرکزی (شهرک صنعتی شمس‌آباد)",
  },
  {
    id: "IS-4040311",
    date: "۰۴ آبان ۱۴۰۵",
    status: "delivered",
    statusLabel: "تحویل‌شده",
    title: "سوئیچ شبکه ۸ پورت PoE صنعتی + رول کابل شبکه Cat6",
    price: "۶,۴۵۰,۰۰۰ تومان",
    destination: "منزل مسکونی (تهران، سعادت‌آباد)",
  },
];

const INITIAL_WARRANTIES: WarrantyItem[] = [
  {
    id: "w-1",
    title: "دوربین بالت تحت شبکه هایک‌ویژن ۴ مگاپیکسل",
    serial: "HK-2026-8841209",
    validUntil: "دی ۱۴۰۸",
  },
  {
    id: "w-2",
    title: "دستگاه ضبط ۱۶ کانال NVR داهوا 4K",
    serial: "DH-NVR4216-55102",
    validUntil: "آذر ۱۴۰۸",
  },
];

const ADDRESS_TYPES = [
  "شرکت / دفتر کار",
  "منزل مسکونی",
  "کارخانه / انبار",
  "مغازه / فروشگاه",
  "باغ / ویلا",
] as const;

const EMPTY_FORM = {
  title: "",
  type: "شرکت / دفتر کار",
  province: "تهران",
  city: "تهران",
  fullAddress: "",
  plaque: "",
  unit: "",
  postalCode: "",
  recipient: "",
  phone: "",
  isDefault: false,
};

/* ================================ main page ================================ */

export default function Profile() {
  const { pushToast } = useShop();

  const [activeTab, setActiveTab] = useState<ProfileTab>("addresses");
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("all");
  const [warranties, setWarranties] = useState<WarrantyItem[]>(INITIAL_WARRANTIES);
  const [newSerial, setNewSerial] = useState("");

  /* Address modal state */
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  /* Account form state */
  const [account, setAccount] = useState({
    fullName: "محمد رضایی",
    nationalId: "0014589632",
    phone: "09123456789",
    email: "m.rezaei@company.ir",
    company: "صنایع فولاد پارس",
    companyId: "10102849501",
    economicCode: "411158923412",
  });

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
  const filteredOrders =
    orderFilter === "all" ? INITIAL_ORDERS : INITIAL_ORDERS.filter((o) => o.status === orderFilter);
  const processingCount = INITIAL_ORDERS.filter((o) => o.status === "processing").length;
  const deliveredCount = INITIAL_ORDERS.filter((o) => o.status === "delivered").length;

  function openAddModal() {
    setEditId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  }

  function openEditModal(addr: Address) {
    setEditId(addr.id);
    setForm({
      title: addr.title,
      type: addr.type,
      province: addr.province,
      city: addr.city,
      fullAddress: addr.fullAddress,
      plaque: addr.plaque,
      unit: addr.unit === "-" ? "" : addr.unit,
      postalCode: addr.postalCode,
      recipient: addr.recipient,
      phone: addr.phone,
      isDefault: addr.isDefault,
    });
    setModalOpen(true);
  }

  function handleSaveAddress(e: React.FormEvent) {
    e.preventDefault();
    const payload: Address = {
      id: editId ?? Date.now(),
      title: form.title.trim(),
      type: form.type,
      province: form.province.trim(),
      city: form.city.trim(),
      fullAddress: form.fullAddress.trim(),
      plaque: form.plaque.trim(),
      unit: form.unit.trim() || "-",
      postalCode: form.postalCode.trim(),
      recipient: form.recipient.trim(),
      phone: form.phone.trim(),
      isDefault: form.isDefault || addresses.length === 0,
    };

    setAddresses((prev) => {
      const base = payload.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      if (editId !== null) {
        return base.map((a) => (a.id === editId ? payload : a));
      }
      return [payload, ...base];
    });

    pushToast(editId !== null ? "آدرس با موفقیت ویرایش شد." : "آدرس جدید با موفقیت ثبت شد.", "success");
    setModalOpen(false);
  }

  function handleSetDefault(id: number) {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    pushToast("آدرس پیش‌فرض تغییر یافت.", "success");
  }

  function handleDeleteAddress(id: number) {
    setAddresses((prev) => {
      const target = prev.find((a) => a.id === id);
      const next = prev.filter((a) => a.id !== id);
      if (target?.isDefault && next.length > 0) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
    pushToast("آدرس انتخاب‌شده حذف شد.", "info");
  }

  function handleRegisterSerial(e: React.FormEvent) {
    e.preventDefault();
    const serial = newSerial.trim().toUpperCase();
    if (!serial) return;
    setWarranties((prev) => [
      {
        id: `w-${Date.now()}`,
        title: "تجهیز ثبت‌شده جدید ایمن صنعت",
        serial,
        validUntil: "دی ۱۴۰۸",
        isNew: true,
      },
      ...prev,
    ]);
    setNewSerial("");
    pushToast("شماره سریال با موفقیت ثبت و گارانتی فعال شد.", "success");
  }

  function handleSaveAccount(e: React.FormEvent) {
    e.preventDefault();
    pushToast("اطلاعات حساب کاربری و مشخصات حقوقی با موفقیت ذخیره شد.", "success");
  }

  const inputCls =
    "h-11 w-full rounded-lg border border-gray-300 bg-brand-light/40 px-3.5 text-sm text-brand-graphite transition-[border-color,box-shadow,background-color] duration-200 focus:border-brand-graphite focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-brand-yellow/30";

  const navBtnCls = (tab: ProfileTab) =>
    cn(
      "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-xs transition-all sm:text-sm",
      activeTab === tab
        ? "bg-brand-graphite font-extrabold text-brand-yellow"
        : "font-semibold text-brand-steel hover:bg-brand-light hover:text-brand-graphite",
    );

  return (
    <div className="flex min-h-screen flex-col bg-brand-light antialiased selection:bg-brand-yellow selection:text-brand-graphite">
      {/* ==================== TOP HEADER ==================== */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to={ROUTES.home} className="group flex items-center gap-3">
            <Logo size={36} />
            <div>
              <div className="text-base leading-none font-extrabold tracking-tight text-brand-graphite">ایمن صنعت</div>
              <div className="mt-0.5 text-[11px] font-medium text-brand-steel">پنل اختصاصی مشتریان</div>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to={ROUTES.home}
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-brand-steel transition-colors hover:bg-brand-light hover:text-brand-graphite sm:inline-flex"
            >
              <span>بازگشت به فروشگاه</span>
              <ChevronLeft className="h-4 w-4" />
            </Link>
            <a
              href="tel:02188888888"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-graphite px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-surface"
            >
              <Phone className="h-4 w-4 text-brand-yellow" />
              <span className="hidden sm:inline">پشتیبانی فنی</span>
            </a>
          </div>
        </div>
      </header>

      {/* ==================== MAIN DASHBOARD LAYOUT ==================== */}
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col items-start gap-6 lg:flex-row">
          {/* ==================== SIDEBAR NAVIGATION ==================== */}
          <aside className="w-full shrink-0 space-y-4 lg:sticky lg:top-24 lg:w-72">
            {/* User Identity Card */}
            <div className="bg-arch-grid rounded-xl border border-brand-surface p-5 text-white shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-lg font-black text-brand-graphite">
                  م‌ر
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-extrabold">مهندس {account.fullName}</div>
                  <div className="mt-0.5 font-mono text-xs text-gray-400" dir="ltr">
                    0912 345 6789
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-gray-400">سطح حساب:</span>
                <span className="inline-flex items-center gap-1.5 rounded bg-brand-yellow/10 px-2.5 py-0.5 font-bold text-brand-yellow">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                  مشتری ویژه پروژه‌ای
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
              <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col [&::-webkit-scrollbar]:hidden">
                <li className="shrink-0">
                  <button type="button" onClick={() => setActiveTab("overview")} className={navBtnCls("overview")}>
                    <span className="flex items-center gap-3">
                      <LayoutGrid className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                      <span>پیشخوان</span>
                    </span>
                  </button>
                </li>
                <li className="shrink-0">
                  <button type="button" onClick={() => setActiveTab("orders")} className={navBtnCls("orders")}>
                    <span className="flex items-center gap-3">
                      <Package className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                      <span>سفارش‌های من</span>
                    </span>
                    <span
                      className={cn(
                        "tnum rounded px-2 py-0.5 text-[11px] font-bold",
                        activeTab === "orders"
                          ? "bg-brand-yellow text-brand-graphite"
                          : "bg-brand-light text-brand-graphite",
                      )}
                    >
                      {toFa(INITIAL_ORDERS.length)}
                    </span>
                  </button>
                </li>
                <li className="shrink-0">
                  <button type="button" onClick={() => setActiveTab("addresses")} className={navBtnCls("addresses")}>
                    <span className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                      <span>آدرس‌های تحویل و نصب</span>
                    </span>
                    <span
                      className={cn(
                        "tnum rounded px-2 py-0.5 text-[11px] font-bold",
                        activeTab === "addresses"
                          ? "bg-brand-yellow text-brand-graphite"
                          : "bg-brand-light text-brand-graphite",
                      )}
                    >
                      {toFa(addresses.length)}
                    </span>
                  </button>
                </li>
                <li className="shrink-0">
                  <button type="button" onClick={() => setActiveTab("warranties")} className={navBtnCls("warranties")}>
                    <span className="flex items-center gap-3">
                      <ShieldCheck className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                      <span>گارانتی‌ها و سریال‌ها</span>
                    </span>
                  </button>
                </li>
                <li className="shrink-0">
                  <button type="button" onClick={() => setActiveTab("account")} className={navBtnCls("account")}>
                    <span className="flex items-center gap-3">
                      <User className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                      <span>اطلاعات حساب و حقوقی</span>
                    </span>
                  </button>
                </li>
                <li className="shrink-0 lg:mt-1 lg:border-t lg:border-gray-100 lg:pt-1">
                  <Link
                    to={ROUTES.login}
                    className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 sm:text-sm"
                  >
                    <LogOut className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                    <span>خروج از حساب</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>

          {/* ==================== MAIN CONTENT AREA ==================== */}
          <main className="w-full min-w-0 flex-1">
            {/* TAB 1: OVERVIEW */}
            {activeTab === "overview" && (
              <section className="space-y-6">
                <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                  <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium text-brand-steel">سفارش‌های جاری</div>
                    <div className="tnum mt-1.5 text-2xl font-black text-brand-graphite">
                      {toFa(processingCount)} <span className="text-xs font-semibold text-brand-steel">سفارش</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium text-brand-steel">تحویل‌شده</div>
                    <div className="tnum mt-1.5 text-2xl font-black text-brand-graphite">
                      {toFa(deliveredCount)} <span className="text-xs font-semibold text-brand-steel">سفارش</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium text-brand-steel">گارانتی‌های فعال</div>
                    <div className="tnum mt-1.5 text-2xl font-black text-brand-graphite">
                      {toFa(warranties.length + 4)} <span className="text-xs font-semibold text-brand-steel">دستگاه</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("addresses")}
                    className="cursor-pointer rounded-xl border border-gray-200 bg-white p-4 text-right shadow-sm transition-colors hover:border-brand-yellow"
                  >
                    <div className="text-xs font-medium text-brand-steel">آدرس‌های ثبت‌شده</div>
                    <div className="tnum mt-1.5 text-2xl font-black text-brand-graphite">
                      {toFa(addresses.length)} <span className="text-xs font-semibold text-brand-steel">آدرس</span>
                    </div>
                  </button>
                </div>

                {/* Latest Order Status */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                    <div>
                      <h2 className="text-base font-extrabold text-brand-graphite">آخرین سفارش در حال پردازش</h2>
                      <p className="mt-0.5 text-xs text-brand-steel">
                        کد پیگیری: <span className="font-mono font-bold text-brand-graphite">IS-4041092</span> • ثبت شده
                        در ۱۰ دی ۱۴۰۵
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow/20 px-3 py-1 text-xs font-bold text-brand-graphite">
                      <span className="h-2 w-2 rounded-full bg-brand-yellow" />
                      در حال آماده‌سازی و تست فنی
                    </span>
                  </div>
                  <div className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
                    <div className="text-sm font-semibold text-brand-graphite">
                      پکیج ۴ دوربین بالت تحت شبکه هایک‌ویژن ۴ مگاپیکسل + دستگاه NVR و هارد ۴ ترابایت
                    </div>
                    <div className="shrink-0 text-left">
                      <div className="tnum text-base font-black text-brand-graphite">
                        ۲۷,۸۰۰,۰۰۰ <span className="text-xs font-medium text-brand-steel">تومان</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab("orders")}
                      className="cursor-pointer text-xs font-bold text-brand-graphite hover:underline"
                    >
                      مشاهده همه سفارش‌ها ←
                    </button>
                    <button
                      type="button"
                      onClick={() => pushToast("پیش‌فاکتور رسمی سفارش IS-4041092 آماده دانلود است.", "success")}
                      className="cursor-pointer rounded-lg bg-brand-light px-3.5 py-2 text-xs font-bold text-brand-graphite transition-colors hover:bg-gray-200"
                    >
                      دریافت فاکتور رسمی
                    </button>
                  </div>
                </div>

                {/* Quick Default Address Preview */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-brand-graphite">آدرس پیش‌فرض تحویل و نصب</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("addresses")}
                      className="cursor-pointer text-xs font-bold text-brand-steel hover:text-brand-graphite"
                    >
                      مدیریت آدرس‌ها ←
                    </button>
                  </div>
                  <div className="rounded-lg border border-gray-200 bg-brand-light/60 p-4 text-sm text-brand-graphite">
                    {defaultAddress ? (
                      <>
                        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-extrabold text-brand-graphite">
                            {defaultAddress.title}{" "}
                            <span className="text-xs font-medium text-brand-steel">({defaultAddress.type})</span>
                          </span>
                          <span className="font-mono text-xs text-brand-steel" dir="ltr">
                            کد پستی: {defaultAddress.postalCode}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-brand-steel sm:text-sm">
                          {defaultAddress.province}، {defaultAddress.city}، {defaultAddress.fullAddress}، پلاک{" "}
                          {defaultAddress.plaque}
                        </p>
                      </>
                    ) : (
                      <span className="text-xs text-brand-steel">آدرس پیش‌فرضی ثبت نشده است.</span>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* TAB 2: ORDERS */}
            {activeTab === "orders" && (
              <section className="space-y-5">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-black text-brand-graphite">تاریخچه سفارش‌ها</h2>
                      <p className="mt-0.5 text-xs text-brand-steel">
                        پیگیری وضعیت ارسال، نصب و دریافت فاکتور رسمی
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-lg bg-brand-light p-1">
                      {(
                        [
                          { id: "all", label: `همه (${toFa(INITIAL_ORDERS.length)})` },
                          { id: "processing", label: `جاری (${toFa(processingCount)})` },
                          { id: "delivered", label: `تحویل‌شده (${toFa(deliveredCount)})` },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setOrderFilter(f.id)}
                          className={cn(
                            "cursor-pointer rounded-md px-3 py-1.5 text-xs transition",
                            orderFilter === f.id
                              ? "bg-white font-bold text-brand-graphite shadow-sm"
                              : "font-semibold text-brand-steel hover:text-brand-graphite",
                          )}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {filteredOrders.map((order) => (
                      <div
                        key={order.id}
                        className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-brand-graphite/40"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3 text-xs">
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-brand-graphite">{order.id}</span>
                            <span className="text-brand-steel">{order.date}</span>
                          </div>
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-1 font-bold",
                              order.status === "processing"
                                ? "bg-brand-yellow/25 text-brand-graphite"
                                : "bg-emerald-50 text-emerald-700",
                            )}
                          >
                            {order.statusLabel}
                          </span>
                        </div>
                        <div className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center">
                          <div className="text-sm font-bold text-brand-graphite">{order.title}</div>
                          <div className="tnum shrink-0 text-sm font-black text-brand-graphite">{order.price}</div>
                        </div>
                        <div className="flex items-center justify-between pt-2 text-xs text-brand-steel">
                          <span>ارسال به: {order.destination}</span>
                          <button
                            type="button"
                            onClick={() => pushToast(`فاکتور سفارش ${order.id} دانلود شد.`, "success")}
                            className="cursor-pointer font-bold text-brand-graphite hover:underline"
                          >
                            دانلود فاکتور
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* TAB 3: ADDRESSES (DEDICATED & FULL CRUD) */}
            {activeTab === "addresses" && (
              <section className="space-y-5">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
                    <div>
                      <h2 className="text-lg font-black text-brand-graphite">آدرس‌های تحویل کالا و محل نصب</h2>
                      <p className="mt-1 text-xs text-brand-steel">
                        آدرس‌های منزل، شرکت، کارخانه یا باغ خود را برای ارسال سریع و اعزام تیم نصب مدیریت کنید.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={openAddModal}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand-yellow px-4 py-2.5 text-xs font-extrabold text-brand-graphite shadow-sm transition-all hover:bg-brand-yellow-hover sm:text-sm"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                      <span>افزودن آدرس جدید</span>
                    </button>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {addresses.length === 0 ? (
                      <div className="col-span-full rounded-xl border-2 border-dashed border-gray-200 py-12 text-center">
                        <p className="text-sm font-bold text-brand-graphite">هنوز آدرسی ثبت نشده است.</p>
                        <p className="mt-1 text-xs text-brand-steel">
                          برای ارسال سریع‌تر سفارش‌ها و اعزام تیم نصب، اولین آدرس خود را اضافه کنید.
                        </p>
                      </div>
                    ) : (
                      addresses.map((addr) => (
                        <div
                          key={addr.id}
                          className={cn(
                            "relative flex flex-col justify-between rounded-xl border p-5 transition-all",
                            addr.isDefault
                              ? "border-brand-graphite bg-brand-light/40 ring-1 ring-brand-yellow/60"
                              : "border-gray-200 bg-white hover:border-gray-300",
                          )}
                        >
                          <div>
                            <div className="mb-3 flex items-start justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-sm font-extrabold text-brand-graphite">{addr.title}</h3>
                                <span className="rounded border border-gray-200 bg-brand-light px-2 py-0.5 text-[11px] font-semibold text-brand-steel">
                                  {addr.type}
                                </span>
                              </div>
                              {addr.isDefault && (
                                <span className="inline-flex shrink-0 items-center rounded-full bg-brand-yellow px-2.5 py-0.5 text-[11px] font-bold text-brand-graphite">
                                  پیش‌فرض
                                </span>
                              )}
                            </div>

                            <p className="text-xs leading-relaxed text-brand-graphite sm:text-sm">
                              {addr.province}، {addr.city}، {addr.fullAddress}، پلاک {addr.plaque}
                              {addr.unit && addr.unit !== "-" ? `، واحد ${addr.unit}` : ""}
                            </p>

                            <div className="mt-4 space-y-1.5 text-xs text-brand-steel">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-brand-graphite">کد پستی:</span>
                                <span className="font-mono" dir="ltr">
                                  {addr.postalCode}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-brand-graphite">تحویل‌گیرنده:</span>
                                <span>{addr.recipient}</span>
                                <span className="text-gray-300">|</span>
                                <span className="font-mono" dir="ltr">
                                  {addr.phone}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-200/70 pt-3.5 text-xs">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => openEditModal(addr)}
                                className="cursor-pointer font-bold text-brand-graphite hover:underline"
                              >
                                ویرایش
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteAddress(addr.id)}
                                className="cursor-pointer font-bold text-red-600 hover:underline"
                              >
                                حذف
                              </button>
                            </div>
                            {addr.isDefault ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                                آدرس اصلی ارسال
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleSetDefault(addr.id)}
                                className="cursor-pointer font-bold text-brand-steel transition-colors hover:text-brand-graphite"
                              >
                                انتخاب به‌عنوان پیش‌فرض
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* TAB 4: WARRANTIES */}
            {activeTab === "warranties" && (
              <section className="space-y-5">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="border-b border-gray-100 pb-5">
                    <h2 className="text-lg font-black text-brand-graphite">گارانتی‌های ۳۶ ماهه و سریال دستگاه‌ها</h2>
                    <p className="mt-1 text-xs text-brand-steel">
                      استعلام اصالت و پیگیری خدمات پس از فروش تجهیزات خریداری‌شده
                    </p>
                  </div>

                  <form
                    onSubmit={handleRegisterSerial}
                    className="mt-5 flex flex-col gap-3 rounded-xl border border-gray-200 bg-brand-light p-4 sm:flex-row"
                  >
                    <input
                      type="text"
                      required
                      value={newSerial}
                      onChange={(e) => setNewSerial(e.target.value)}
                      placeholder="شماره سریال دستگاه (مثلاً: HK-DS2CD-994821)"
                      dir="ltr"
                      className="h-11 flex-1 rounded-lg border border-gray-300 bg-white px-4 text-left font-mono text-sm focus:border-brand-graphite focus:outline-none focus:ring-[3px] focus:ring-brand-yellow/30"
                    />
                    <button
                      type="submit"
                      className="h-11 shrink-0 cursor-pointer rounded-lg bg-brand-graphite px-5 text-xs font-bold text-brand-yellow transition-colors hover:bg-brand-surface sm:text-sm"
                    >
                      ثبت و فعال‌سازی گارانتی
                    </button>
                  </form>

                  <div className="mt-5 space-y-3">
                    {warranties.map((w) => (
                      <div
                        key={w.id}
                        className={cn(
                          "flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center",
                          w.isNew ? "border-brand-yellow bg-brand-yellow/5" : "border-gray-200",
                        )}
                      >
                        <div>
                          <div className="text-sm font-bold text-brand-graphite">{w.title}</div>
                          <div className="mt-1 font-mono text-xs text-brand-steel" dir="ltr">
                            SN: {w.serial}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-brand-steel">
                            اعتبار تا: <strong className="text-brand-graphite">{w.validUntil}</strong>
                          </span>
                          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                            فعال
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* TAB 5: ACCOUNT & LEGAL INFO */}
            {activeTab === "account" && (
              <section className="space-y-5">
                <form
                  onSubmit={handleSaveAccount}
                  className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-black text-brand-graphite">اطلاعات شخصی حساب کاربری</h2>
                    <p className="mt-0.5 text-xs text-brand-steel">
                      اطلاعات زیر برای ثبت سفارش و صدور ضمانت‌نامه استفاده می‌شود.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-brand-graphite">نام و نام خانوادگی</label>
                      <input
                        type="text"
                        required
                        value={account.fullName}
                        onChange={(e) => setAccount((a) => ({ ...a, fullName: e.target.value }))}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-brand-graphite">کد ملی</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={account.nationalId}
                        onChange={(e) => setAccount((a) => ({ ...a, nationalId: e.target.value }))}
                        className={cn(inputCls, "text-left font-mono")}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-brand-graphite">
                        شماره موبایل (تاییدشده)
                      </label>
                      <input
                        type="tel"
                        dir="ltr"
                        disabled
                        value={account.phone}
                        className="h-11 w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-100 px-3.5 text-left font-mono text-sm text-brand-steel"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-brand-graphite">ایمیل</label>
                      <input
                        type="email"
                        dir="ltr"
                        value={account.email}
                        onChange={(e) => setAccount((a) => ({ ...a, email: e.target.value }))}
                        className={cn(inputCls, "text-left")}
                      />
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <h3 className="mb-1 text-sm font-extrabold text-brand-graphite">
                      اطلاعات حقوقی (ویژه صدور فاکتور رسمی)
                    </h3>
                    <p className="mb-4 text-xs text-brand-steel">
                      در صورتی که خرید به نام شرکت یا سازمان انجام می‌شود، این بخش را تکمیل کنید.
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-brand-graphite">نام شرکت / سازمان</label>
                        <input
                          type="text"
                          value={account.company}
                          onChange={(e) => setAccount((a) => ({ ...a, company: e.target.value }))}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-brand-graphite">شناسه ملی</label>
                        <input
                          type="text"
                          dir="ltr"
                          value={account.companyId}
                          onChange={(e) => setAccount((a) => ({ ...a, companyId: e.target.value }))}
                          className={cn(inputCls, "text-left font-mono")}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-brand-graphite">کد اقتصادی</label>
                        <input
                          type="text"
                          dir="ltr"
                          value={account.economicCode}
                          onChange={(e) => setAccount((a) => ({ ...a, economicCode: e.target.value }))}
                          className={cn(inputCls, "text-left font-mono")}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="h-11 cursor-pointer rounded-lg bg-brand-yellow px-6 text-sm font-extrabold text-brand-graphite shadow-sm transition-colors hover:bg-brand-yellow-hover"
                    >
                      ذخیره تغییرات
                    </button>
                  </div>
                </form>
              </section>
            )}
          </main>
        </div>
      </div>

      {/* ==================== ADD / EDIT ADDRESS MODAL ==================== */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editId !== null ? "ویرایش آدرس" : "افزودن آدرس جدید"}
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-graphite/70 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-brand-graphite px-6 py-4 text-white">
              <h3 className="text-base font-extrabold">{editId !== null ? "ویرایش آدرس" : "افزودن آدرس جدید"}</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="بستن"
                className="cursor-pointer text-gray-400 transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="max-h-[82vh] space-y-4 overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">عنوان آدرس</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="مثلاً: دفتر مرکزی، انبار غرب"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">نوع کاربری محیط</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                    className={inputCls}
                  >
                    {ADDRESS_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">استان</label>
                  <input
                    type="text"
                    required
                    value={form.province}
                    onChange={(e) => setForm((f) => ({ ...f, province: e.target.value }))}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">شهر</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-brand-graphite">نشانی پستی کامل</label>
                <textarea
                  rows={2}
                  required
                  value={form.fullAddress}
                  onChange={(e) => setForm((f) => ({ ...f, fullAddress: e.target.value }))}
                  placeholder="خیابان، کوچه، نام ساختمان..."
                  className="w-full resize-none rounded-lg border border-gray-300 bg-brand-light/40 p-3.5 text-sm text-brand-graphite focus:border-brand-graphite focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-brand-yellow/30"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">پلاک</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={form.plaque}
                    onChange={(e) => setForm((f) => ({ ...f, plaque: e.target.value }))}
                    className={cn(inputCls, "px-3 text-center")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">واحد</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={form.unit}
                    onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
                    className={cn(inputCls, "px-3 text-center")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">کد پستی ۱۰ رقمی</label>
                  <input
                    type="text"
                    required
                    maxLength={10}
                    dir="ltr"
                    placeholder="1997713451"
                    value={form.postalCode}
                    onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                    className={cn(inputCls, "px-3 text-left font-mono")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-gray-100 pt-2 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">نام تحویل‌گیرنده</label>
                  <input
                    type="text"
                    required
                    value={form.recipient}
                    onChange={(e) => setForm((f) => ({ ...f, recipient: e.target.value }))}
                    placeholder="نام و نام خانوادگی"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-brand-graphite">شماره تماس تحویل‌گیرنده</label>
                  <input
                    type="tel"
                    required
                    maxLength={11}
                    dir="ltr"
                    placeholder="09123456789"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className={cn(inputCls, "text-left font-mono")}
                  />
                </div>
              </div>

              <label className="inline-flex cursor-pointer select-none items-center gap-2.5 pt-1">
                <input
                  type="checkbox"
                  checked={form.isDefault}
                  onChange={(e) => setForm((f) => ({ ...f, isDefault: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300 accent-brand-graphite"
                />
                <span className="text-xs font-bold text-brand-graphite">
                  تنظیم به‌عنوان آدرس پیش‌فرض تحویل و نصب
                </span>
              </label>

              <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-11 cursor-pointer rounded-lg border border-gray-300 px-4 text-xs font-bold text-brand-steel hover:text-brand-graphite"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="h-11 cursor-pointer rounded-lg bg-brand-yellow px-6 text-xs font-extrabold text-brand-graphite transition-colors hover:bg-brand-yellow-hover sm:text-sm"
                >
                  ثبت و ذخیره آدرس
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
