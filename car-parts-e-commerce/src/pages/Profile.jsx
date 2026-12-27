import { createElement, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Package,
  Car,
  LogOut,
  ChevronLeft,
  Check,
  Edit3,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import '@/styles/apex.css';

const INITIAL_USER = {
  name: 'علی رضایی',
  phone: '۰۹۱۲۳۴۵۶۷۸۹',
  email: 'ali.rezaei@example.com',
  memberSince: 'عضویت از ۱۴۰۳',
  car: {
    brand: 'BMW',
    model: 'M4 Competition',
    year: '2023',
  },
};

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    province: 'تهران',
    city: 'تهران',
    postalCode: '۱۹۳۸۸۵۳۴۱۱',
    address: 'تهران، بلوار اندرزگو، خیابان سلیمی شمالی، پلاک ۱۸، واحد ۴',
    isDefault: true,
  },
];

const EMPTY_ADDRESS = {
  province: '',
  city: '',
  postalCode: '',
  address: '',
};

const ORDERS = [
  {
    id: 'APX-9482',
    date: '۱۴۰۵/۰۹/۱۸',
    items: 'فرمان اسپرت D-Cut کربن خشک با نمایشگر LED',
    total: '۴۸,۵۰۰,۰۰۰ تومان',
    status: 'تحویل شده',
    statusTone: 'emerald',
  },
  {
    id: 'APX-9610',
    date: '۱۴۰۵/۱۰/۰۲',
    items: 'کیت نورپردازی محیطی ۶۴ رنگ هوشمند فیبرنوری',
    total: '۱۶,۹۰۰,۰۰۰ تومان',
    status: 'در حال ارسال',
    statusTone: 'orange',
  },
];

const TABS = [
  { id: 'info', label: 'اطلاعات حساب', icon: User },
  { id: 'addresses', label: 'آدرس‌های من', icon: MapPin },
  { id: 'orders', label: 'سفارش‌های من', icon: Package },
  { id: 'garage', label: 'گاراژ من', icon: Car },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState('info');
  const [user, setUser] = useState(INITIAL_USER);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [newAddress, setNewAddress] = useState(EMPTY_ADDRESS);
  const [addressError, setAddressError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [savedMessage, setSavedMessage] = useState('اطلاعات با موفقیت ذخیره شد');
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const flashSaved = (message = 'اطلاعات با موفقیت ذخیره شد') => {
    setSavedMessage(message);
    setSavedNotice(true);
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleSave = (e) => {
    e.preventDefault();
    flashSaved('اطلاعات با موفقیت ذخیره شد');
  };

  const resetAddressForm = () => {
    setShowAddAddress(false);
    setEditingAddressId(null);
    setNewAddress(EMPTY_ADDRESS);
    setAddressError('');
  };

  const handleEditAddress = (addr) => {
    setEditingAddressId(addr.id);
    setNewAddress({
      province: addr.province,
      city: addr.city,
      postalCode: addr.postalCode || '',
      address: addr.address,
    });
    setAddressError('');
    setShowAddAddress(true);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (
      !newAddress.province.trim() ||
      !newAddress.city.trim() ||
      !newAddress.address.trim()
    ) {
      setAddressError('لطفاً استان، شهر و آدرس کامل را وارد کنید.');
      return;
    }
    setAddressError('');
    if (editingAddressId) {
      setAddresses((prev) =>
        prev.map((addr) =>
          addr.id === editingAddressId
            ? {
                ...addr,
                province: newAddress.province.trim(),
                city: newAddress.city.trim(),
                postalCode: newAddress.postalCode.trim(),
                address: newAddress.address.trim(),
              }
            : addr
        )
      );
      resetAddressForm();
      flashSaved('آدرس با موفقیت به‌روزرسانی شد');
      return;
    }
    const created = {
      id: `addr-${Date.now()}`,
      province: newAddress.province.trim(),
      city: newAddress.city.trim(),
      postalCode: newAddress.postalCode.trim(),
      address: newAddress.address.trim(),
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, created]);
    resetAddressForm();
    flashSaved('آدرس جدید با موفقیت ثبت شد');
  };

  const handleSetDefaultAddress = (id) => {
    setAddresses((prev) =>
      prev.map((addr) => ({ ...addr, isDefault: addr.id === id }))
    );
  };

  const handleDeleteAddress = (id) => {
    if (editingAddressId === id) {
      resetAddressForm();
    }
    setAddresses((prev) => {
      const next = prev.filter((addr) => addr.id !== id);
      if (next.length > 0 && !next.some((addr) => addr.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#070709] text-white selection:bg-[#FF5A1F]/30"
      style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
    >
      {/* Top Header */}
      <header className="border-b border-white/[0.07] bg-[#070709]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#FF5A1F] flex items-center justify-center shadow-[0_0_20px_rgba(255,90,31,0.4)]">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-white fill-none stroke-current stroke-[2.2]"
              >
                <path d="M12 4L4 19h16L12 4z" />
                <path d="M12 11v4" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-sm sm:text-base font-extrabold text-white">
                اپکس موتور
              </div>
              <div className="text-[10px] tracking-[0.2em] text-[#FF5A1F] font-semibold">
                APEX MOTOR
              </div>
            </div>
          </Link>

          <Link
            to="/products"
            className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-400 mb-8">
          <Link to="/" className="hover:text-white transition-colors">
            صفحه اصلی
          </Link>
          <ChevronLeft className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-[#FF5A1F] font-medium">پروفایل کاربری</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* SIDEBAR */}
          <aside className="lg:col-span-4 rounded-3xl bg-[#111114] border border-white/[0.08] p-6">
            {/* User Header */}
            <div className="flex items-center gap-4 pb-6 mb-6 border-b border-white/[0.07]">
              <div className="w-14 h-14 rounded-2xl bg-[#FF5A1F]/15 border border-[#FF5A1F]/35 flex items-center justify-center text-lg font-black text-[#FF5A1F] shrink-0">
                {user.name.trim().charAt(0) || 'ک'}
              </div>
              <div className="min-w-0">
                <h1 className="text-base font-extrabold text-white truncate">
                  {user.name}
                </h1>
                <p dir="ltr" className="text-xs text-zinc-400 text-right mt-0.5">
                  {user.phone}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 mt-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {user.memberSince}
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="space-y-2" aria-label="بخش‌های حساب کاربری">
              {TABS.map(({ id, label, icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setActiveTab(id);
                      setSavedNotice(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FF5A1F] text-white shadow-[0_6px_22px_rgba(255,90,31,0.28)]'
                        : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {createElement(icon, { className: 'w-4 h-4' })}
                    <span>{label}</span>
                  </button>
                );
              })}

              <div className="pt-4 mt-4 border-t border-white/[0.07]">
                <Link
                  to="/login"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>خروج از حساب</span>
                </Link>
              </div>
            </nav>
          </aside>

          {/* CONTENT PANEL */}
          <main className="lg:col-span-8 rounded-3xl bg-[#111114] border border-white/[0.08] p-6 sm:p-8">
            {/* TAB 1: ACCOUNT INFO */}
            {activeTab === 'info' && (
              <form onSubmit={handleSave} className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
                  <div>
                    <h2 className="text-lg font-extrabold text-white">
                      اطلاعات حساب کاربری
                    </h2>
                    <p className="text-xs text-zinc-400 mt-1">
                      مشخصات فردی و اطلاعات تماس
                    </p>
                  </div>
                  <Edit3 className="w-4 h-4 text-zinc-500" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="profile-name"
                      className="block text-xs text-zinc-400 mb-2"
                    >
                      نام و نام خانوادگی
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="profile-name"
                        type="text"
                        value={user.name}
                        onChange={(e) =>
                          setUser({ ...user, name: e.target.value })
                        }
                        className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="profile-phone"
                      className="block text-xs text-zinc-400 mb-2"
                    >
                      شماره موبایل
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-zinc-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="profile-phone"
                        type="tel"
                        dir="ltr"
                        value={user.phone}
                        onChange={(e) =>
                          setUser({ ...user, phone: e.target.value })
                        }
                        className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-email"
                    className="block text-xs text-zinc-400 mb-2"
                  >
                    ایمیل
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="profile-email"
                      type="email"
                      dir="ltr"
                      value={user.email}
                      onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                      }
                      className="w-full h-11 pr-10 pl-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors shadow-[0_6px_24px_rgba(255,90,31,0.3)] cursor-pointer"
                  >
                    ذخیره تغییرات
                  </button>

                  {savedNotice && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                      <Check className="w-4 h-4" />
                      اطلاعات با موفقیت ذخیره شد
                    </span>
                  )}
                </div>
              </form>
            )}

            {/* TAB 2: ADDRESSES */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.07]">
                  <div>
                    <h2 className="text-lg font-extrabold text-white">
                      آدرس‌های من
                    </h2>
                    <p className="text-xs text-zinc-400 mt-1">
                      مدیریت آدرس‌های ارسال و تحویل سفارش‌ها
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (showAddAddress) {
                        resetAddressForm();
                      } else {
                        setEditingAddressId(null);
                        setNewAddress(EMPTY_ADDRESS);
                        setAddressError('');
                        setShowAddAddress(true);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors shadow-[0_6px_24px_rgba(255,90,31,0.3)] cursor-pointer"
                  >
                    {showAddAddress ? (
                      <>
                        <X className="w-4 h-4" />
                        <span>انصراف</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>افزودن آدرس جدید</span>
                      </>
                    )}
                  </button>
                </div>

                {savedNotice && !showAddAddress && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <Check className="w-4 h-4" />
                    {savedMessage}
                  </div>
                )}

                {/* Add / Edit Address Form (shown on button click) */}
                {showAddAddress && (
                  <form
                    onSubmit={handleAddAddress}
                    className="p-5 rounded-2xl bg-[#070709] border border-[#FF5A1F]/30 space-y-4"
                  >
                    <div className="text-sm font-bold text-white">
                      {editingAddressId ? 'ویرایش آدرس' : 'ثبت آدرس جدید'}
                    </div>

                    {addressError && (
                      <div className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                        {addressError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="address-province"
                          className="block text-xs text-zinc-400 mb-2"
                        >
                          استان
                        </label>
                        <input
                          id="address-province"
                          type="text"
                          value={newAddress.province}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              province: e.target.value,
                            })
                          }
                          placeholder="مثلاً: تهران"
                          className="w-full h-11 px-4 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="address-city"
                          className="block text-xs text-zinc-400 mb-2"
                        >
                          شهر
                        </label>
                        <input
                          id="address-city"
                          type="text"
                          value={newAddress.city}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              city: e.target.value,
                            })
                          }
                          placeholder="مثلاً: تهران"
                          className="w-full h-11 px-4 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="address-postal-code"
                          className="block text-xs text-zinc-400 mb-2"
                        >
                          کد پستی
                        </label>
                        <input
                          id="address-postal-code"
                          type="text"
                          dir="ltr"
                          value={newAddress.postalCode}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              postalCode: e.target.value,
                            })
                          }
                          placeholder="1938853411"
                          className="w-full h-11 px-4 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left placeholder:text-zinc-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="address-full"
                        className="block text-xs text-zinc-400 mb-2"
                      >
                        آدرس کامل تحویل سفارش
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-zinc-500 absolute right-3.5 top-3.5 pointer-events-none" />
                        <textarea
                          id="address-full"
                          rows={3}
                          value={newAddress.address}
                          onChange={(e) =>
                            setNewAddress({
                              ...newAddress,
                              address: e.target.value,
                            })
                          }
                          placeholder="خیابان، کوچه، پلاک، واحد..."
                          className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white placeholder:text-zinc-600 resize-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        {editingAddressId ? 'به‌روزرسانی آدرس' : 'ذخیره آدرس'}
                      </button>
                      <button
                        type="button"
                        onClick={resetAddressForm}
                        className="px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        انصراف
                      </button>
                    </div>
                  </form>
                )}

                {/* Saved Addresses List */}
                {addresses.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-[#070709] border border-white/[0.07] text-center text-xs text-zinc-400">
                    هنوز آدرسی ثبت نشده است. روی «افزودن آدرس جدید» کلیک کنید.
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="p-5 rounded-2xl bg-[#070709] border border-white/[0.07] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#FF5A1F] shrink-0" />
                            <span className="text-sm font-bold text-white">
                              استان {addr.province}، {addr.city}
                            </span>
                            {addr.isDefault && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                                پیش‌فرض
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed">
                            {addr.address}
                          </p>
                          {addr.postalCode && (
                            <p className="text-xs text-zinc-500">
                              کد پستی:{' '}
                              <span dir="ltr" className="inline-block">
                                {addr.postalCode}
                              </span>
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {!addr.isDefault && (
                            <button
                              type="button"
                              onClick={() => handleSetDefaultAddress(addr.id)}
                              className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-zinc-300 transition-colors cursor-pointer"
                            >
                              انتخاب پیش‌فرض
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleEditAddress(addr)}
                            aria-label="ویرایش آدرس"
                            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteAddress(addr.id)}
                            aria-label="حذف آدرس"
                            className="p-2 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-white/[0.07]">
                  <h2 className="text-lg font-extrabold text-white">
                    سفارش‌های من
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    تاریخچه خریدها و وضعیت ارسال
                  </p>
                </div>

                <div className="space-y-3.5">
                  {ORDERS.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 rounded-2xl bg-[#070709] border border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-1.5">
                          <span className="text-xs font-mono font-bold text-[#FF5A1F]">
                            #{order.id}
                          </span>
                          <span className="text-xs text-zinc-500">
                            {order.date}
                          </span>
                        </div>
                        <div className="text-sm font-bold text-white">
                          {order.items}
                        </div>
                        <div className="text-xs text-zinc-400 mt-1">
                          مبلغ کل: {order.total}
                        </div>
                      </div>

                      <span
                        className={`self-start sm:self-center px-3 py-1.5 rounded-full text-xs font-semibold border ${
                          order.statusTone === 'emerald'
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                            : 'bg-[#FF5A1F]/15 border-[#FF5A1F]/30 text-[#FF7A45]'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: MY GARAGE */}
            {activeTab === 'garage' && (
              <form onSubmit={handleSave} className="space-y-6">
                <div className="pb-4 border-b border-white/[0.07]">
                  <h2 className="text-lg font-extrabold text-white">
                    گاراژ من
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    مدل خودروی خود را ثبت کنید تا قطعات سازگار به شما پیشنهاد شود
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="garage-brand"
                      className="block text-xs text-zinc-400 mb-2"
                    >
                      برند خودرو
                    </label>
                    <input
                      id="garage-brand"
                      type="text"
                      dir="ltr"
                      value={user.car.brand}
                      onChange={(e) =>
                        setUser({
                          ...user,
                          car: { ...user.car, brand: e.target.value },
                        })
                      }
                      className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="garage-model"
                      className="block text-xs text-zinc-400 mb-2"
                    >
                      مدل
                    </label>
                    <input
                      id="garage-model"
                      type="text"
                      dir="ltr"
                      value={user.car.model}
                      onChange={(e) =>
                        setUser({
                          ...user,
                          car: { ...user.car, model: e.target.value },
                        })
                      }
                      className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="garage-year"
                      className="block text-xs text-zinc-400 mb-2"
                    >
                      سال ساخت
                    </label>
                    <input
                      id="garage-year"
                      type="text"
                      dir="ltr"
                      value={user.car.year}
                      onChange={(e) =>
                        setUser({
                          ...user,
                          car: { ...user.car, year: e.target.value },
                        })
                      }
                      className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors shadow-[0_6px_24px_rgba(255,90,31,0.3)] cursor-pointer"
                  >
                    به‌روزرسانی خودرو
                  </button>

                  {savedNotice && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                      <Check className="w-4 h-4" />
                      ذخیره شد
                    </span>
                  )}
                </div>
              </form>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
