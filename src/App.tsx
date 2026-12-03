import { useEffect, useMemo, useRef, useState, type ReactNode, type FormEvent } from "react";
import {
  Menu, X, ArrowLeft, ChevronLeft, ChevronRight, MessageCircle, Phone, MapPin,
  Check, Upload, Trash2, Star, Ruler, Plus, Search, Clock, Eye,
} from "lucide-react";

/* Brand icon (lucide no longer ships brand icons) */
function Instagram({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}
import {
  PROJECTS, CURTAINS, SERVICES, TIMELINE, TEAM, INSTAGRAM_POSTS, PROJECT_FILTERS, CURTAIN_FILTERS,
  INSTAGRAM_URL, INSTAGRAM_HANDLE, PHONE_DISPLAY, STUDIO_ADDRESS, waLink, faNum,
  type Project, type Curtain,
} from "./data";

/* ---------------- Types & storage ---------------- */
type View = "home" | "projects" | "project" | "curtains" | "curtain" | "services" | "about" | "contact" | "admin";
interface Page { view: View; id?: string }
interface ConsultReq {
  id: string; code: string; kind: string; name: string; phone: string; type: string;
  location: string; area: string; budget: string; services: string; desc: string;
  product: string; files: string[]; status: string; date: string;
}
interface ContactInfo { phone: string; address: string; instagram: string }

const load = <T,>(key: string, fallback: T): T => {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
};
const save = (key: string, val: unknown) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* noop */ } };

const NAV: { label: string; view: View }[] = [
  { label: "صفحه اصلی", view: "home" },
  { label: "پروژه‌ها", view: "projects" },
  { label: "خدمات معماری", view: "services" },
  { label: "پرده‌های خاص", view: "curtains" },
  { label: "درباره ما", view: "about" },
  { label: "تماس با ما", view: "contact" },
];

/* ---------------- Reveal helper ---------------- */
function Reveal({ children, className = "", delay = 0, img = false }: { children: ReactNode; className?: string; delay?: number; img?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ob = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("in-view"); ob.disconnect(); } }), { threshold: 0.12 });
    ob.observe(el); return () => ob.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`${img ? "reveal-img" : "reveal"} ${className}`}>{children}</div>;
}

function SectionTag({ num, title, light = false }: { num: string; title: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className={`text-[11px] tracking-[0.25em] font-bold ${light ? "text-cream" : "text-burgundy"}`}>{num}</span>
      <span className={`h-px w-10 ${light ? "bg-cream/60" : "bg-burgundy"}`} />
      <span className={`text-xs font-medium ${light ? "text-cream/80" : "text-charcoal/60"}`}>{title}</span>
    </div>
  );
}

/* ---------------- Before / After ---------------- */
function BeforeAfter({ before, after, title }: { before: string; after: string; title: string }) {
  const [pos, setPos] = useState(55);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const update = (clientX: number) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div>
      <div
        ref={ref}
        className="ba-handle relative aspect-[16/9] overflow-hidden select-none bg-sand"
        onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); update(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) update(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
      >
        <img src={after} alt={`${title} ـ بعد از اجرا`} className="absolute inset-0 h-full w-full object-cover img-tint" draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={before} alt={`${title} ـ پیش از اجرا`} className="absolute inset-0 h-full w-full object-cover grayscale-[0.4]" draggable={false} />
        </div>
        <span className="absolute top-4 right-4 bg-charcoal/80 text-warm text-[11px] px-3 py-1.5">پیش از بازسازی</span>
        <span className="absolute top-4 left-4 bg-burgundy text-warm text-[11px] px-3 py-1.5">پس از اجرا</span>
        <div className="absolute top-0 bottom-0 w-[2px] bg-warm shadow" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-burgundy text-cream grid place-items-center shadow-lg">
            <span className="flex items-center"><ChevronRight size={15} /><ChevronLeft size={15} className="-mr-2.5" /></span>
          </span>
        </div>
      </div>
      <p className="mt-3 text-xs text-charcoal/50 flex items-center gap-2"><Eye size={14} className="text-burgundy" /> نوار را بکشید تا تحول فضا را از نزدیک ببینید؛ تصاویر این بخش نمونه هستند و با عکس‌های واقعی پروژه جایگزین می‌شوند.</p>
    </div>
  );
}

/* ---------------- App ---------------- */
export default function App() {
  const [page, setPage] = useState<Page>({ view: "home" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [consult, setConsult] = useState<{ open: boolean; presetType: string; presetProduct: string }>({ open: false, presetType: "", presetProduct: "" });
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [requests, setRequests] = useState<ConsultReq[]>(() => load("danjeh_requests", []));
  const [extraCurtains, setExtraCurtains] = useState<Curtain[]>(() => load("danjeh_curtains", []));
  const [featuredMap, setFeaturedMap] = useState<Record<string, boolean>>(() => load("danjeh_featured", {}));
  const [contactInfo, setContactInfo] = useState<ContactInfo>(() => load("danjeh_contact", { phone: PHONE_DISPLAY, address: STUDIO_ADDRESS, instagram: INSTAGRAM_URL }));

  const projects: Project[] = useMemo(() => PROJECTS.map((p) => ({ ...p, featured: featuredMap[p.id] ?? p.featured })), [featuredMap]);
  const curtains: Curtain[] = useMemo(() => [...extraCurtains, ...CURTAINS], [extraCurtains]);

  useEffect(() => { save("danjeh_requests", requests); }, [requests]);
  useEffect(() => { save("danjeh_curtains", extraCurtains); }, [extraCurtains]);
  useEffect(() => { save("danjeh_featured", featuredMap); }, [featuredMap]);
  useEffect(() => { save("danjeh_contact", contactInfo); }, [contactInfo]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((l) => l && { ...l, index: (l.index + 1) % l.images.length });
      if (e.key === "ArrowRight") setLightbox((l) => l && { ...l, index: (l.index - 1 + l.images.length) % l.images.length });
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [lightbox]);

  const go = (view: View, id?: string) => { setPage({ view, id }); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); };
  const openConsult = (presetType = "", presetProduct = "") => { setConsult({ open: true, presetType, presetProduct }); setMenuOpen(false); };
  const openLB = (images: string[], index = 0) => setLightbox({ images, index });

  const addRequest = (data: Omit<ConsultReq, "id" | "code" | "status" | "date">) => {
    const req: ConsultReq = {
      ...data, id: Date.now().toString(), code: `DH-${faNum(1000 + Math.floor(Math.random() * 9000))}`,
      status: "جدید", date: new Date().toLocaleDateString("fa-IR"),
    };
    setRequests((r) => [req, ...r]);
    return req;
  };

  const transparent = page.view === "home" && !scrolled && !menuOpen;

  return (
    <div className="min-h-screen bg-warm text-charcoal antialiased">
      {/* Header */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${transparent ? "bg-transparent" : "bg-warm/95 backdrop-blur-md border-b border-beige/50"}`}>
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 h-[72px] flex items-center justify-between gap-4">
          <button onClick={() => go("home")} className="flex items-center gap-3 shrink-0" aria-label="دانژه هوم ـ صفحه اصلی">
            <span className={`w-11 h-11 grid place-items-center text-xl font-black leading-none ${transparent ? "bg-cream text-burgundy" : "bg-burgundy text-cream"}`}>د</span>
            <span className="text-right leading-tight">
              <span className={`block font-extrabold text-[17px] ${transparent ? "text-warm" : "text-charcoal"}`}>دانژه هوم</span>
              <span className={`block text-[8.5px] tracking-[0.32em] font-medium ${transparent ? "text-cream/90" : "text-burgundy"}`} dir="ltr">DANJEH HOME DESIGN</span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-8" aria-label="ناوبری اصلی">
            {NAV.map((n) => {
              const active = page.view === n.view || (n.view === "projects" && page.view === "project") || (n.view === "curtains" && page.view === "curtain");
              return (
                <button key={n.view} onClick={() => go(n.view)} className={`link-line text-[13.5px] font-medium transition-colors ${active ? "active font-bold" : ""} ${transparent ? "text-warm/90 hover:text-warm" : active ? "text-burgundy" : "text-charcoal/70 hover:text-burgundy"}`}>
                  {n.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a href={contactInfo.instagram} target="_blank" rel="noreferrer" aria-label="اینستاگرام دانژه هوم" className={`hidden sm:grid w-10 h-10 place-items-center border transition-colors ${transparent ? "border-warm/40 text-warm hover:bg-warm hover:text-burgundy" : "border-beige text-burgundy hover:bg-burgundy hover:text-cream"}`}>
              <Instagram size={17} />
            </a>
            <button onClick={() => openConsult()} className={`hidden sm:inline-flex items-center gap-2 px-5 h-10 text-[13px] font-bold transition-colors ${transparent ? "bg-cream text-burgundy hover:bg-warm" : "bg-burgundy text-cream hover:bg-burgundy-dark"}`}>
              درخواست مشاوره
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="منو" className={`lg:hidden grid w-10 h-10 place-items-center border ${transparent ? "border-warm/40 text-warm" : "border-beige text-charcoal"}`}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-burgundy-deep text-warm flex flex-col page-enter">
          <div className="h-[72px] px-5 flex items-center justify-between border-b border-warm/15">
            <span className="font-extrabold text-lg">دانژه هوم</span>
            <button onClick={() => setMenuOpen(false)} aria-label="بستن منو" className="w-10 h-10 grid place-items-center border border-warm/30"><X size={20} /></button>
          </div>
          <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
            {NAV.map((n, i) => (
              <button key={n.view} onClick={() => go(n.view)} className="fade-up text-right py-3.5 border-b border-warm/10 flex items-baseline gap-4 group" style={{ animationDelay: `${i * 70}ms` }}>
                <span className="text-cream/50 text-xs font-bold">{faNum(i + 1)}</span>
                <span className="text-2xl font-bold group-hover:text-cream transition-colors">{n.label}</span>
              </button>
            ))}
          </nav>
          <div className="px-8 pb-10">
            <button onClick={() => openConsult()} className="w-full bg-cream text-burgundy font-bold py-4 text-[15px]">درخواست مشاوره تخصصی</button>
            <p className="mt-4 text-center text-cream/60 text-xs" dir="ltr">{INSTAGRAM_HANDLE}</p>
          </div>
        </div>
      )}

      <main key={page.view + (page.id ?? "")} className="page-enter">
        {page.view === "home" && <HomePage go={go} openConsult={openConsult} openLB={openLB} projects={projects} curtains={curtains} />}
        {page.view === "projects" && <ProjectsPage go={go} projects={projects} openLB={openLB} />}
        {page.view === "project" && <ProjectDetail project={projects.find((p) => p.id === page.id) ?? projects[0]} go={go} openLB={openLB} openConsult={openConsult} all={projects} />}
        {page.view === "curtains" && <CurtainsPage go={go} curtains={curtains} openConsult={openConsult} addRequest={addRequest} />}
        {page.view === "curtain" && <CurtainDetail curtain={curtains.find((c) => c.id === page.id) ?? curtains[0]} all={curtains} go={go} openLB={openLB} openConsult={openConsult} />}
        {page.view === "services" && <ServicesPage openConsult={openConsult} />}
        {page.view === "about" && <AboutPage go={go} openLB={openLB} />}
        {page.view === "contact" && <ContactPage addRequest={addRequest} contactInfo={contactInfo} />}
        {page.view === "admin" && (
          <AdminPage
            requests={requests} setRequests={setRequests} projects={projects} setFeaturedMap={setFeaturedMap}
            curtains={curtains} setExtraCurtains={setExtraCurtains} contactInfo={contactInfo} setContactInfo={setContactInfo} go={go}
          />
        )}
      </main>

      <Footer go={go} contactInfo={contactInfo} />
      <div className="h-16 md:hidden bg-burgundy-deep" aria-hidden="true" />

      {/* Floating mobile CTA */}
      {!menuOpen && !consult.open && page.view !== "admin" && (
        <div className="fixed bottom-3 inset-x-3 z-40 md:hidden flex shadow-xl shadow-burgundy/25">
          <button onClick={() => openConsult()} className="flex-1 bg-burgundy text-cream font-bold py-3.5 text-sm">درخواست مشاوره</button>
          <a href={waLink("سلام، برای مشاوره طراحی و اجرای پروژه با استودیو دانژه هوم در تماس هستم.")} target="_blank" rel="noreferrer" aria-label="واتس‌اپ" className="w-14 bg-charcoal text-cream grid place-items-center"><MessageCircle size={20} /></a>
        </div>
      )}

      {/* Consultation modal */}
      {consult.open && (
        <ConsultModal presetType={consult.presetType} presetProduct={consult.presetProduct} close={() => setConsult({ ...consult, open: false })} addRequest={addRequest} />
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-charcoal/97 flex items-center justify-center lb-in" role="dialog" aria-label="نمایش بزرگ تصویر">
          <button onClick={() => setLightbox(null)} aria-label="بستن" className="absolute top-5 left-5 z-10 w-11 h-11 grid place-items-center border border-warm/40 text-warm hover:bg-burgundy transition-colors"><X size={20} /></button>
          <span className="absolute top-7 right-6 text-cream/70 text-sm">{faNum(lightbox.index + 1)} / {faNum(lightbox.images.length)}</span>
          <button aria-label="تصویر قبلی" onClick={() => setLightbox({ ...lightbox, index: (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length })} className="absolute right-3 md:right-6 z-10 w-11 h-11 grid place-items-center border border-warm/40 text-warm hover:bg-burgundy transition-colors"><ChevronRight size={20} /></button>
          <button aria-label="تصویر بعدی" onClick={() => setLightbox({ ...lightbox, index: (lightbox.index + 1) % lightbox.images.length })} className="absolute left-3 md:left-6 z-10 w-11 h-11 grid place-items-center border border-warm/40 text-warm hover:bg-burgundy transition-colors"><ChevronLeft size={20} /></button>
          <img key={lightbox.index} src={lightbox.images[lightbox.index]} alt="تصویر بزرگ پروژه" className="max-h-[86vh] max-w-[92vw] object-contain lb-in" />
        </div>
      )}
    </div>
  );
}

/* ---------------- Footer ---------------- */
function Footer({ go, contactInfo }: { go: (v: View, id?: string) => void; contactInfo: ContactInfo }) {
  return (
    <footer className="bg-burgundy-deep text-warm relative overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10 pt-16 pb-8 relative">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-warm/12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-11 h-11 grid place-items-center bg-cream text-burgundy text-xl font-black">د</span>
              <span>
                <span className="block font-extrabold text-lg leading-tight">دانژه هوم</span>
                <span className="block text-[8.5px] tracking-[0.32em] text-cream/70" dir="ltr">DANJEH HOME DESIGN</span>
              </span>
            </div>
            <p className="text-cream/65 text-sm leading-7 max-w-xs">گروه معماری و طراحی داخلی در لاهیجان، گیلان. از تصور تا واقعیت، از طراحی تا زندگی.</p>
            <a href={contactInfo.instagram} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 border border-cream/40 px-4 py-2.5 text-xs hover:bg-cream hover:text-burgundy transition-colors">
              <Instagram size={15} /> <span dir="ltr">{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-cream font-bold text-sm mb-4">دسترسی سریع</h3>
            <ul className="space-y-2.5 text-sm text-warm/70">
              {NAV.map((n) => <li key={n.view}><button onClick={() => go(n.view)} className="hover:text-cream transition-colors">{n.label}</button></li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-cream font-bold text-sm mb-4">خدمات</h3>
            <ul className="space-y-2.5 text-sm text-warm/70">
              {SERVICES.slice(0, 6).map((s) => <li key={s.title}><button onClick={() => go("services")} className="hover:text-cream transition-colors">{s.title}</button></li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-cream font-bold text-sm mb-4">استودیو</h3>
            <p className="flex gap-2 text-sm text-warm/70 leading-6"><MapPin size={16} className="shrink-0 mt-1 text-cream/60" />{contactInfo.address}</p>
            <p className="flex gap-2 text-sm text-warm/70 mt-3 items-center"><Phone size={16} className="text-cream/60" />{contactInfo.phone}</p>
            <a href={waLink("سلام، برای مشاوره با استودیو دانژه هوم در تماس هستم.")} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-cream hover:text-warm"><MessageCircle size={16} /> گفت‌وگو در واتس‌اپ</a>
          </div>
        </div>
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-warm/45">
          <p>© گروه معماری دانژه هوم — لاهیجان، گیلان</p>
          <p className="text-center">تصاویر و مشخصات پروژه‌ها در این نسخه نمونه‌اند و با دارایی‌های رسمی استودیو به‌روزرسانی می‌شوند.</p>
          <button onClick={() => go("admin")} className="hover:text-cream underline underline-offset-4">پنل مدیریت محتوا</button>
        </div>
      </div>
      <div className="pointer-events-none select-none absolute -bottom-10 left-0 right-0 text-center text-[19vw] leading-none font-black text-warm/[0.04]" dir="ltr">DANJEH</div>
    </footer>
  );
}

/* ---------------- Consultation modal ---------------- */
function ConsultModal({ presetType, presetProduct, close, addRequest }: { presetType: string; presetProduct: string; close: () => void; addRequest: (d: Omit<ConsultReq, "id" | "code" | "status" | "date">) => ConsultReq }) {
  const [done, setDone] = useState<ConsultReq | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const req = addRequest({
      kind: presetProduct ? "سفارش پرده" : "مشاوره معماری",
      name: String(f.get("name") ?? ""), phone: String(f.get("phone") ?? ""),
      type: String(f.get("type") ?? presetType ?? "مشاوره عمومی"),
      location: String(f.get("location") ?? ""), area: String(f.get("area") ?? ""), budget: "",
      services: presetType, desc: String(f.get("desc") ?? ""), product: presetProduct, files: [],
    });
    setDone(req);
  };
  return (
    <div className="fixed inset-0 z-[90] flex items-end md:items-center justify-center p-0 md:p-6" role="dialog" aria-label="فرم درخواست مشاوره">
      <div className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm" onClick={close} />
      <div className="relative bg-warm w-full max-w-lg max-h-[92vh] overflow-y-auto modal-in">
        <div className="sticky top-0 bg-burgundy text-cream px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="font-extrabold">{presetProduct ? "درخواست سفارش پرده" : "درخواست مشاوره"}</h2>
            {presetProduct && <p className="text-cream/70 text-xs mt-0.5">{presetProduct}</p>}
          </div>
          <button onClick={close} aria-label="بستن" className="w-9 h-9 grid place-items-center border border-cream/40 hover:bg-cream hover:text-burgundy transition-colors"><X size={17} /></button>
        </div>
        {done ? (
          <div className="p-8 text-center">
            <span className="mx-auto w-16 h-16 grid place-items-center rounded-full bg-burgundy text-cream mb-5"><Check size={28} /></span>
            <h3 className="font-extrabold text-xl mb-2">درخواست شما ثبت شد</h3>
            <p className="text-sm text-charcoal/60 leading-7">کد پیگیری شما <b className="text-burgundy">{done.code}</b> است. تیم دانژه هوم به‌زودی با شما تماس می‌گیرد.</p>
            <div className="mt-6 flex flex-col gap-2.5">
              <a href={waLink(`سلام، من ${done.name} هستم. درخواست ${done.kind} با کد ${done.code} ثبت کردم و پیگیر آن هستم.`)} target="_blank" rel="noreferrer" className="bg-burgundy text-cream py-3.5 font-bold text-sm inline-flex items-center justify-center gap-2"><MessageCircle size={17} /> ادامه گفت‌وگو در واتس‌اپ</a>
              <button onClick={close} className="border border-beige py-3.5 text-sm font-medium">بستن</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-xs font-bold text-charcoal/70 block mb-1.5">نام و نام خانوادگی *</label><input name="name" required className="field" placeholder="نام شما" /></div>
              <div><label className="text-xs font-bold text-charcoal/70 block mb-1.5">شماره تماس *</label><input name="phone" required type="tel" minLength={10} className="field" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style={{ textAlign: "left" }} /></div>
            </div>
            <div><label className="text-xs font-bold text-charcoal/70 block mb-1.5">نوع درخواست</label>
              <select name="type" defaultValue={presetType || "مشاوره معماری"} className="field">
                <option>مشاوره معماری</option><option>طراحی داخلی</option><option>بازسازی و نوسازی</option>
                <option>طراحی و اجرای پروژه</option><option>پرده‌های خاص</option><option>سایر</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-xs font-bold text-charcoal/70 block mb-1.5">شهر پروژه</label><input name="location" className="field" placeholder="لاهیجان" /></div>
              <div><label className="text-xs font-bold text-charcoal/70 block mb-1.5">متراژ تقریبی</label><input name="area" className="field" placeholder="مثال: ۱۲۰ متر" /></div>
            </div>
            <div><label className="text-xs font-bold text-charcoal/70 block mb-1.5">درباره پروژه‌تان بنویسید</label><textarea name="desc" rows={3} className="field resize-none" placeholder="از فضای رویایی‌تان بگویید..." /></div>
            <button className="w-full bg-burgundy text-cream py-4 font-bold text-sm hover:bg-burgundy-dark transition-colors">ثبت درخواست مشاوره</button>
            <p className="text-center text-[11px] text-charcoal/45">با ثبت درخواست، تیم دانژه هوم در اولین فرصت با شما تماس می‌گیرد.</p>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------------- Shared bits ---------------- */
function PageHero({ eyebrow, title, desc, image, tall = false }: { eyebrow: string; title: ReactNode; desc?: string; image: string; tall?: boolean }) {
  return (
    <section className={`relative ${tall ? "h-[78vh] min-h-[540px]" : "h-[52vh] min-h-[420px]"} overflow-hidden bg-charcoal`}>
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover img-tint opacity-90" />
      <div className="absolute inset-0 bg-burgundy-deep/55" />
      <div className="relative h-full mx-auto max-w-[1500px] px-5 md:px-10 flex flex-col justify-end pb-12 pt-28">
        <p className="fade-up text-cream text-xs font-bold tracking-[0.2em] mb-4">{eyebrow}</p>
        <h1 className="fade-up fade-up-1 text-warm text-4xl md:text-6xl font-black leading-[1.15] max-w-3xl">{title}</h1>
        {desc && <p className="fade-up fade-up-2 text-cream/85 mt-5 max-w-xl leading-8 text-[15px]">{desc}</p>}
      </div>
    </section>
  );
}

function ProjectCard({ p, go, aspect = "aspect-[4/3]" }: { p: Project; go: (v: View, id?: string) => void; aspect?: string }) {
  return (
    <article className="group cursor-pointer" onClick={() => go("project", p.id)}>
      <div className={`relative overflow-hidden ${aspect} bg-sand`}>
        <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover img-zoom img-tint" />
        <span className="absolute top-4 right-4 bg-warm/92 text-burgundy text-[11px] font-bold px-3 py-1.5">{p.category}</span>
        {p.sample && <span className="absolute top-4 left-4 bg-charcoal/70 text-warm text-[10px] px-2.5 py-1">محتوای نمونه</span>}
        <div className="absolute inset-0 bg-burgundy/85 opacity-0 group-hover:opacity-100 transition-opacity duration-500 grid place-items-center">
          <span className="text-cream border border-cream/70 px-6 py-3 text-sm font-bold inline-flex items-center gap-2">مشاهده داستان پروژه <ArrowLeft size={16} /></span>
        </div>
      </div>
      <div className="pt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-extrabold group-hover:text-burgundy transition-colors">{p.title}</h3>
          <p className="text-[13px] text-charcoal/55 mt-1">{p.location} ـ {p.area}</p>
        </div>
        <span className={`shrink-0 text-[11px] font-bold px-2.5 py-1 mt-1 ${p.status === "تکمیل شده" ? "bg-cream/60 text-burgundy" : "bg-burgundy text-cream"}`}>{p.status}</span>
      </div>
    </article>
  );
}

function SampleNote() {
  return (
    <div className="bg-sand border border-beige/70 px-4 py-3 text-[12px] leading-6 text-charcoal/65 flex gap-2 items-start">
      <Eye size={15} className="text-burgundy shrink-0 mt-1" />
      <span><b className="text-burgundy">محتوای نمونه:</b> پروژه‌ها و تصاویر این بخش تا دریافت دارایی‌های رسمی از استودیو، نمونه‌اند و ساختار پورتفولیو را نشان می‌دهند. پس از تأیید، با پروژه‌های واقعی دانژه هوم جایگزین می‌شوند.</span>
    </div>
  );
}

/* ---------------- HOME ---------------- */
function HomePage({ go, openConsult, openLB, projects, curtains }: { go: (v: View, id?: string) => void; openConsult: (t?: string, p?: string) => void; openLB: (i: string[], n?: number) => void; projects: Project[]; curtains: Curtain[] }) {
  const heroRef = useRef<HTMLImageElement>(null);
  const [svc, setSvc] = useState(1);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const onS = () => { if (heroRef.current) heroRef.current.style.transform = `translateY(${window.scrollY * 0.28}px) scale(1.05)`; };
    window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, []);
  const featured = projects.filter((p) => p.featured);
  const layout = ["md:col-span-7", "md:col-span-5 md:mt-28", "md:col-span-5", "md:col-span-7 md:-mt-16", "md:col-span-6 md:mt-10", "md:col-span-6 md:-mt-8"];

  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] min-h-[620px] overflow-hidden bg-charcoal">
        <img ref={heroRef} src="https://images.pexels.com/photos/8082330/pexels-photo-8082330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000" alt="فضای داخلی لوکس با نور طبیعی" className="hero-zoom absolute inset-0 h-full w-full object-cover img-tint will-change-transform" />
        <div className="absolute inset-0 bg-charcoal/45" />
        <div className="absolute inset-y-0 right-0 w-full md:w-2/3 bg-burgundy-deep/35" style={{ maskImage: "linear-gradient(to left, black 40%, transparent)", WebkitMaskImage: "linear-gradient(to left, black 40%, transparent)" }} />
        <div className="relative h-full mx-auto max-w-[1500px] px-5 md:px-10 flex flex-col justify-center pt-24">
          <p className="fade-up flex items-center gap-3 text-cream text-xs md:text-sm font-bold tracking-[0.18em] mb-6">
            <span className="w-10 h-px bg-cream" /> گروه معماری دانژه هوم ـ لاهیجان، گیلان
          </p>
          <h1 className="fade-up fade-up-1 text-warm font-black leading-[1.2] text-[38px] md:text-[68px] max-w-3xl">
            از تصور تا واقعیت،<br />از طراحی تا <span className="text-cream">زندگی</span>
          </h1>
          <p className="fade-up fade-up-2 text-cream/90 text-base md:text-lg leading-9 mt-6 max-w-xl">طراحی و اجرای فضاهایی که بازتاب شخصیت، سبک زندگی و سلیقه شما هستند.</p>
          <div className="fade-up fade-up-3 flex flex-wrap gap-3 mt-9">
            <button onClick={() => go("projects")} className="bg-burgundy text-cream px-8 py-4 font-bold text-sm inline-flex items-center gap-2 hover:bg-burgundy-dark transition-colors">مشاهده پروژه‌ها <ArrowLeft size={17} /></button>
            <button onClick={() => openConsult()} className="border border-warm/70 text-warm px-8 py-4 font-bold text-sm hover:bg-warm hover:text-burgundy transition-colors">شروع یک پروژه</button>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0">
          <div className="mx-auto max-w-[1500px] px-5 md:px-10 pb-6 flex items-end justify-between text-cream/80 text-[11px]">
            <span className="hidden md:flex items-center gap-2"><MapPin size={13} /> لاهیجان، کمربندی، نبش گلستان ۱۷</span>
            <span className="flex flex-col items-center gap-2">اسکرول کنید<span className="scroll-line block w-px h-12 bg-cream" /></span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-warm inline-flex items-center gap-1.5" dir="ltr"><Instagram size={13} /> danjeh.home.design</a>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-burgundy text-cream overflow-hidden py-3.5" dir="ltr">
        <div className="marquee-track flex whitespace-nowrap w-max">
          {[0, 1].map((k) => (
            <span key={k} className="flex items-center text-[13px] font-medium tracking-wide">
              {["طراحی معماری", "طراحی داخلی", "بازسازی و نوسازی", "پرده‌های خاص", "طراحی و اجرا", "انتخاب متریال", "مشاوره معماری"].map((t) => (
                <span key={t} className="flex items-center"><span className="px-6">{t}</span><span className="text-cream/50 text-[9px]">◆</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Intro */}
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative">
            <Reveal img><img src="https://images.pexels.com/photos/7005270/pexels-photo-7005270.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200" alt="نشیمن مدرن کرم و چوب" className="w-full aspect-[4/5] object-cover img-tint" loading="lazy" /></Reveal>
            <Reveal delay={200} className="absolute -bottom-8 -left-2 md:-left-8 w-44 md:w-56 border-[6px] border-warm shadow-xl shadow-charcoal/10 hidden sm:block">
              <img src="https://images.pexels.com/photos/6958132/pexels-photo-6958132.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" alt="پنجره با پرده حریر" className="w-full aspect-square object-cover" loading="lazy" />
            </Reveal>
            <span className="absolute -top-4 -right-2 bg-burgundy text-cream text-[11px] font-bold px-3 py-2">استودیو معماری ـ لاهیجان</span>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionTag num={faNum(1)} title="معرفی استودیو" />
            <Reveal><h2 className="text-3xl md:text-5xl font-black leading-[1.35]">ما فقط فضا طراحی نمی‌کنیم؛<br /><span className="text-burgundy">تجربه زندگی</span> می‌سازیم.</h2></Reveal>
            <Reveal delay={120}><p className="mt-6 text-charcoal/65 leading-8 text-[15px]">دانژه هوم یک استودیوی حرفه‌ای معماری و طراحی داخلی در لاهیجان است؛ جایی که طراحی معماری، طراحی داخلی و اجرا در یک مسیر یکپارچه کنار هم قرار می‌گیرند. از نخستین اسکیس تا نصب آخرین پرده، هر جزئیات با وسواس یک تیم طراحی می‌شود تا فضایی بسازیم که بازتاب شخصیت و سبک زندگی شما باشد.</p></Reveal>
            <div className="grid sm:grid-cols-3 gap-px bg-beige/60 border border-beige/60 mt-10">
              {[["طراحی یکپارچه", "معماری، داخلی و اجرا در یک تیم"], ["جزئیات پرده خاص", "بوتیک اختصاصی پرده دانژه هوم"], ["نظارت مستقیم", "گزارش تصویری از روند اجرا"]].map(([t, d]) => (
                <div key={t} className="bg-warm p-5">
                  <h3 className="font-extrabold text-burgundy text-[15px]">{t}</h3>
                  <p className="text-[12px] text-charcoal/55 mt-1.5 leading-5">{d}</p>
                </div>
              ))}
            </div>
            <Reveal delay={150}><button onClick={() => go("about")} className="mt-8 link-line text-burgundy font-bold text-sm inline-flex items-center gap-2">درباره استودیو بیشتر بدانید <ArrowLeft size={16} /></button></Reveal>
          </div>
        </div>
      </section>

      {/* Selected projects */}
      <section className="bg-sand/60 border-y border-beige/50">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-6">
            <div>
              <SectionTag num={faNum(2)} title="پورتفولیو" />
              <Reveal><h2 className="text-3xl md:text-5xl font-black leading-tight">پروژه‌های <span className="text-burgundy">منتخب</span></h2></Reveal>
            </div>
            <button onClick={() => go("projects")} className="border border-burgundy text-burgundy px-6 py-3 text-sm font-bold hover:bg-burgundy hover:text-cream transition-colors inline-flex items-center gap-2">همه پروژه‌ها <ArrowLeft size={15} /></button>
          </div>
          <Reveal className="mb-12 max-w-3xl"><SampleNote /></Reveal>
          <div className="grid md:grid-cols-12 gap-x-8 gap-y-14">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 120} className={`md:col-span-6 ${layout[i] ?? ""}`}>
                <ProjectCard p={p} go={go} aspect={i % 3 === 0 ? "aspect-[16/11]" : "aspect-[4/3]"} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services interactive */}
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-32">
        <SectionTag num={faNum(3)} title="خدمات معماری" />
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <Reveal><h2 className="text-3xl md:text-5xl font-black leading-tight">از ایده تا کلید،<br />در کنار شما هستیم</h2></Reveal>
          <button onClick={() => go("services")} className="link-line text-burgundy font-bold text-sm inline-flex items-center gap-2">مشاهده همه خدمات <ArrowLeft size={16} /></button>
        </div>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            {SERVICES.map((s, i) => (
              <div key={s.title} onMouseEnter={() => setSvc(i)} onClick={() => setSvc(i)} className={`border-t ${i === SERVICES.length - 1 ? "border-b" : ""} border-beige py-5 cursor-pointer transition-all ${svc === i ? "pr-4" : ""}`}>
                <div className="flex items-baseline gap-4">
                  <span className={`text-xs font-black ${svc === i ? "text-burgundy" : "text-charcoal/35"}`}>{faNum(i + 1)}</span>
                  <h3 className={`text-lg md:text-[22px] font-extrabold transition-colors ${svc === i ? "text-burgundy" : "text-charcoal/70"}`}>{s.title}</h3>
                </div>
                <div className={`overflow-hidden transition-all duration-500 ${svc === i ? "max-h-44 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                  <p className="text-sm text-charcoal/60 leading-7 pr-9">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28 relative overflow-hidden bg-sand">
              <img key={svc} src={SERVICES[svc].image} alt={SERVICES[svc].title} className="w-full aspect-[4/3] object-cover img-tint lb-in" loading="lazy" />
              <div className="absolute bottom-0 inset-x-0 bg-warm/95 backdrop-blur px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-extrabold text-burgundy">{SERVICES[svc].title}</p>
                  <p className="text-[11px] text-charcoal/55 mt-0.5">{SERVICES[svc].deliverables.join(" ـ ")}</p>
                </div>
                <button onClick={() => openConsult(SERVICES[svc].title)} className="shrink-0 bg-burgundy text-cream px-4 py-2.5 text-xs font-bold hover:bg-burgundy-dark">درخواست این خدمت</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-charcoal text-warm relative overflow-hidden">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-32">
          <SectionTag num={faNum(4)} title="از طراحی تا اجرا" light />
          <Reveal><h2 className="text-3xl md:text-5xl font-black leading-tight mb-14">مسیر پروژه شما،<br />گام‌به‌گام و شفاف</h2></Reveal>
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative overflow-hidden cursor-pointer group" onClick={() => openLB(TIMELINE.map((t) => t.image), step)}>
                <img key={step} src={TIMELINE[step].image} alt={TIMELINE[step].title} className="w-full aspect-[4/3] object-cover lb-in img-tint" loading="lazy" />
                <span className="absolute bottom-4 right-4 bg-warm/90 text-charcoal text-[11px] font-bold px-3 py-1.5 inline-flex items-center gap-1.5"><Eye size={13} /> مشاهده بزرگ</span>
              </div>
              <div className="mt-5 bg-warm/5 border border-warm/12 p-6 min-h-[130px]" key={`t${step}`}>
                <p className="text-cream text-xs font-bold mb-2">گام {faNum(step + 1)} از {faNum(TIMELINE.length)}</p>
                <h3 className="font-extrabold text-xl mb-2">{TIMELINE[step].title}</h3>
                <p className="text-warm/65 text-sm leading-7">{TIMELINE[step].desc}</p>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative pr-6 md:pr-0">
                <div className="hidden md:block absolute top-5 inset-x-0 h-px bg-warm/15" />
                <div className="hidden md:block absolute top-5 right-0 h-px bg-cream transition-all duration-700" style={{ width: `${(step / (TIMELINE.length - 1)) * 100}%` }} />
                <div className="flex md:grid md:grid-cols-6 flex-col gap-4 md:gap-2">
                  {TIMELINE.map((t, i) => (
                    <button key={t.title} onClick={() => setStep(i)} className="flex md:flex-col items-center md:items-start gap-3 text-right group">
                      <span className={`relative z-10 w-10 h-10 shrink-0 grid place-items-center text-sm font-black border transition-all duration-300 ${i <= step ? "bg-burgundy border-burgundy text-cream" : "bg-charcoal border-warm/30 text-warm/60 group-hover:border-cream"}`}>{faNum(i + 1)}</span>
                      <span className={`text-[13px] leading-5 ${i === step ? "text-cream font-bold" : "text-warm/55 group-hover:text-warm"}`}>{t.title}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 mt-10">
                <button disabled={step === 0} onClick={() => setStep(step - 1)} className="border border-warm/30 px-5 py-3 text-sm disabled:opacity-30 hover:bg-warm hover:text-charcoal transition-colors inline-flex items-center gap-2"><ChevronRight size={16} /> گام قبل</button>
                <button disabled={step === TIMELINE.length - 1} onClick={() => setStep(step + 1)} className="bg-burgundy px-5 py-3 text-sm font-bold disabled:opacity-30 hover:bg-burgundy-dark transition-colors inline-flex items-center gap-2">گام بعد <ChevronLeft size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curtains exclusive */}
      <section className="bg-burgundy-deep text-warm relative overflow-hidden">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-32 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionTag num={faNum(5)} title="بوتیک پرده دانژه هوم" light />
            <Reveal><h2 className="text-3xl md:text-5xl font-black leading-[1.3]">جزئیاتی که به فضا<br /><span className="text-cream">شخصیت</span> می‌دهند</h2></Reveal>
            <Reveal delay={120}><p className="mt-6 text-cream/75 leading-8 text-[15px]">پرده، آخرین لایه‌ای است که نور را شکل می‌دهد و امضای فضا را کامل می‌کند. در بوتیک پرده دانژه هوم، هر پرده برای پنجره شما اندازه‌گیری، دوخته و نصب می‌شود؛ از حریرهای لطیف تا مخمل‌های کلاسیک بورگاندی.</p></Reveal>
            <ul className="mt-7 space-y-3 text-sm text-cream/85">
              {["اندازه‌گیری حضوری در محل پروژه", "انتخاب پارچه و رنگ از نزدیک، با نمونه واقعی", "دوخت سفارشی در هر ابعاد و ارتفاع", "نصب نهایی و تنظیم افتادگی پرده"].map((t) => (
                <li key={t} className="flex items-center gap-2.5"><Check size={16} className="text-cream shrink-0" />{t}</li>
              ))}
            </ul>
            <button onClick={() => go("curtains")} className="mt-9 bg-cream text-burgundy px-8 py-4 font-bold text-sm inline-flex items-center gap-2 hover:bg-warm transition-colors">مشاهده مجموعه پرده‌ها <ArrowLeft size={17} /></button>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 md:gap-4">
            <Reveal img className="row-span-2"><img src={curtains[1].image} alt="بافت ساتن بژ پرده" className="h-full w-full object-cover min-h-[320px]" loading="lazy" /></Reveal>
            <Reveal img delay={120}><img src={curtains[0].image} alt="پرده حریر با نور طبیعی" className="w-full aspect-[4/3] object-cover" loading="lazy" /></Reveal>
            <Reveal img delay={200}><img src={curtains[2].image} alt="پرده لینن طبیعی" className="w-full aspect-[4/3] object-cover" loading="lazy" /></Reveal>
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <SectionTag num={faNum(6)} title="از اینستاگرام ما" />
            <Reveal><h2 className="text-3xl md:text-5xl font-black">هر روز، یک ایده تازه</h2></Reveal>
            <p className="mt-3 text-charcoal/55 text-sm" dir="ltr" style={{ textAlign: "right" }}>{INSTAGRAM_HANDLE}</p>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="bg-burgundy text-cream px-6 py-3.5 text-sm font-bold inline-flex items-center gap-2 hover:bg-burgundy-dark transition-colors"><Instagram size={17} /> دنبال کردن در اینستاگرام</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {INSTAGRAM_POSTS.map((p, i) => (
            <Reveal key={i} delay={i * 70}>
              <a href={p.link} target="_blank" rel="noreferrer" className="group relative block overflow-hidden bg-sand aspect-square">
                <img src={p.image} alt={p.caption} loading="lazy" className="h-full w-full object-cover img-zoom img-tint" />
                <span className="absolute inset-0 bg-burgundy/85 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center gap-2 text-center px-3">
                  <Instagram size={22} className="text-cream" />
                  <span className="text-cream text-[12px] leading-5">{p.caption}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-[12px] text-charcoal/45">برای دیدن تازه‌ترین پروژه‌ها، مجموعه پرده‌ها و پشت صحنه اجرا، صفحه رسمی اینستاگرام دانژه هوم را دنبال کنید.</p>
      </section>

      {/* Final CTA */}
      <section className="border-t border-beige/60">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <SectionTag num={faNum(7)} title="شروع همکاری" />
            <Reveal><h2 className="text-3xl md:text-[52px] font-black leading-[1.3]">فضای رویایی شما،<br />از یک <span className="text-burgundy">گفتگو</span> شروع می‌شود.</h2></Reveal>
            <Reveal delay={120}><p className="mt-5 text-charcoal/60 leading-8 max-w-lg text-[15px]">کافی است چند دقیقه درباره خانه یا فضای کاری‌تان صحبت کنیم. مشاوره نخستین، مسیر درست پروژه و برآورد اولیه را روشن می‌کند.</p></Reveal>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={() => openConsult()} className="bg-burgundy text-cream px-9 py-4 font-bold text-sm hover:bg-burgundy-dark transition-colors inline-flex items-center gap-2">درخواست مشاوره <ArrowLeft size={17} /></button>
              <a href={waLink("سلام، برای شروع گفتگو درباره پروژه‌ام با استودیو دانژه هوم تماس گرفتم.")} target="_blank" rel="noreferrer" className="border border-charcoal/30 px-8 py-4 font-bold text-sm inline-flex items-center gap-2 hover:border-burgundy hover:text-burgundy transition-colors"><MessageCircle size={17} /> پیام در واتس‌اپ</a>
            </div>
          </div>
          <Reveal img className="lg:col-span-5"><img src="https://images.pexels.com/photos/7546713/pexels-photo-7546713.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000" alt="نشیمن مدرن با شومینه" className="w-full aspect-[4/3] object-cover img-tint" loading="lazy" /></Reveal>
        </div>
      </section>
    </>
  );
}

/* ---------------- PROJECTS PAGE ---------------- */
function ProjectsPage({ go, projects, openLB }: { go: (v: View, id?: string) => void; projects: Project[]; openLB: (i: string[], n?: number) => void }) {
  const [filter, setFilter] = useState("همه پروژه‌ها");
  const [query, setQuery] = useState("");
  const list = projects.filter((p) => (filter === "همه پروژه‌ها" || p.tags.includes(filter)) && (p.title.includes(query) || p.location.includes(query)));
  void openLB;
  return (
    <>
      <PageHero eyebrow="پورتفولیو معماری دانژه هوم" title={<>روایت فضاهایی که<br />ساخته‌ایم</>} desc="هر پروژه، داستانی است از یک ایده تا یک زندگی. دسته‌بندی موردعلاقه‌تان را انتخاب کنید و داستان کامل هر فضا را بخوانید." image="https://images.pexels.com/photos/8134750/pexels-photo-8134750.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=2000" />
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-14 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2.5 text-[13px] font-bold border transition-colors ${filter === f ? "bg-burgundy text-cream border-burgundy" : "border-beige text-charcoal/65 hover:border-burgundy hover:text-burgundy"}`}>{f}</button>
            ))}
          </div>
          <label className="flex items-center gap-2 border border-beige px-3.5 py-2.5 min-w-[240px] focus-within:border-burgundy transition-colors">
            <Search size={16} className="text-charcoal/40" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجو در پروژه‌ها..." className="bg-transparent outline-none text-sm w-full placeholder:text-charcoal/35" />
          </label>
        </div>
        <p className="text-sm text-charcoal/50 mb-4">{faNum(list.length)} پروژه نمایش داده می‌شود</p>
        <Reveal className="mb-12"><SampleNote /></Reveal>
        {list.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-beige">
            <p className="font-bold text-lg mb-2">پروژه‌ای با این جست‌وجو پیدا نشد</p>
            <p className="text-sm text-charcoal/50">فیلتر یا عبارت دیگری را امتحان کنید.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14">
            {list.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 100} className={i % 3 === 1 ? "xl:mt-14" : ""}>
                <ProjectCard p={p} go={go} aspect={i % 2 ? "aspect-[4/3]" : "aspect-[16/11]"} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

/* ---------------- PROJECT DETAIL ---------------- */
function ProjectDetail({ project: p, go, openLB, openConsult, all }: { project: Project; go: (v: View, id?: string) => void; openLB: (i: string[], n?: number) => void; openConsult: (t?: string, pr?: string) => void; all: Project[] }) {
  const next = all[(all.findIndex((x) => x.id === p.id) + 1) % all.length];
  const drawings = [
    "https://images.pexels.com/photos/4458193/pexels-photo-4458193.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/4458205/pexels-photo-4458205.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/8837511/pexels-photo-8837511.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  ];
  return (
    <>
      <section className="relative h-[86vh] min-h-[560px] overflow-hidden bg-charcoal">
        <img src={p.image} alt={p.title} className="hero-zoom absolute inset-0 h-full w-full object-cover img-tint" />
        <div className="absolute inset-0 bg-charcoal/40" />
        <div className="relative h-full mx-auto max-w-[1500px] px-5 md:px-10 flex flex-col justify-end pb-12 pt-28">
          <button onClick={() => go("projects")} className="fade-up text-cream/85 text-xs font-bold inline-flex items-center gap-2 mb-6 hover:text-warm w-fit"><ChevronRight size={15} /> بازگشت به پروژه‌ها</button>
          <p className="fade-up fade-up-1 text-cream text-xs font-bold tracking-[0.18em] mb-3">{p.category} ـ {p.location} ـ {p.status}</p>
          <h1 className="fade-up fade-up-2 text-warm text-4xl md:text-6xl font-black leading-tight">{p.title}</h1>
          <div className="fade-up fade-up-3 flex flex-wrap gap-2.5 mt-7">
            <button onClick={() => openLB(p.gallery, 0)} className="bg-cream text-burgundy px-6 py-3 text-sm font-bold inline-flex items-center gap-2 hover:bg-warm"><Eye size={16} /> مشاهده گالری کامل</button>
            <button onClick={() => openConsult(p.category === "معماری" ? "طراحی معماری" : "طراحی داخلی")} className="border border-warm/70 text-warm px-6 py-3 text-sm font-bold hover:bg-burgundy hover:border-burgundy transition-colors">پروژه مشابه می‌خواهم</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <SectionTag num={faNum(1)} title="معرفی پروژه" />
            <Reveal><p className="text-lg md:text-xl leading-9 text-charcoal/80">{p.overview}</p></Reveal>
            <Reveal delay={100}><h2 className="text-2xl font-black mt-12 mb-4">کانسپت و فلسفه طراحی</h2>
              <p className="leading-8 text-charcoal/65 text-[15px]">{p.concept}</p></Reveal>
            <Reveal delay={120} className="mt-10"><SampleNote /></Reveal>
          </div>
          <aside className="lg:col-span-5">
            <div className="bg-burgundy text-cream p-7 lg:sticky lg:top-28">
              <h2 className="font-extrabold text-lg mb-5">مشخصات پروژه</h2>
              <dl>
                {p.specs.map((s) => (
                  <div key={s.label} className="flex items-center justify-between gap-4 py-3 border-b border-cream/15 last:border-0 text-sm">
                    <dt className="text-cream/65">{s.label}</dt><dd className="font-bold text-left">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <button onClick={() => openConsult()} className="mt-6 w-full bg-cream text-burgundy py-3.5 font-bold text-sm hover:bg-warm transition-colors">شروع پروژه مشابه</button>
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-sand/60 border-y border-beige/50">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-20">
          <SectionTag num={faNum(2)} title="گالری تصاویر" />
          <Reveal><h2 className="text-3xl font-black mb-10">فضای نهایی پروژه</h2></Reveal>
          <div className="grid md:grid-cols-12 gap-4">
            {p.gallery.map((g, i) => (
              <Reveal key={i} img delay={i * 80} className={i === 0 ? "md:col-span-8" : i === 1 ? "md:col-span-4" : "md:col-span-6"}>
                <button onClick={() => openLB(p.gallery, i)} className="block w-full overflow-hidden group relative bg-sand">
                  <img src={g} alt={`${p.title} ـ تصویر ${faNum(i + 1)}`} loading="lazy" className={`w-full object-cover img-zoom img-tint ${i < 2 ? "aspect-[16/10]" : "aspect-[16/9]"}`} />
                  <span className="absolute inset-0 bg-burgundy/70 opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center text-cream text-sm font-bold">مشاهده در اندازه کامل</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Before After + progress */}
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-20 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <SectionTag num={faNum(3)} title="تحول فضا" />
          <Reveal><h2 className="text-3xl font-black mb-8">قبل و بعد</h2></Reveal>
          <Reveal><BeforeAfter before={p.before} after={p.gallery[1] ?? p.image} title={p.title} /></Reveal>
        </div>
        <div className="lg:col-span-5">
          <SectionTag num={faNum(4)} title="روند اجرا" />
          <Reveal><h2 className="text-3xl font-black mb-8">مراحل پیشرفت کار</h2></Reveal>
          <div className="space-y-5">
            {p.progress.map((pr, i) => (
              <Reveal key={pr.stage} delay={i * 80}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="font-bold">{pr.stage}</span><span className="text-burgundy font-black">{faNum(pr.percent)}٪</span>
                </div>
                <div className="h-[6px] bg-beige/50 overflow-hidden"><div className="h-full bg-burgundy transition-all duration-1000" style={{ width: `${pr.percent}%` }} /></div>
                <p className="text-[12px] text-charcoal/50 mt-1.5">{pr.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Drawings + moodboard */}
      <section className="bg-charcoal text-warm">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-20">
          <SectionTag num={faNum(5)} title="از کاغذ تا فضا" light />
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <Reveal><h2 className="text-3xl font-black mb-8">نقشه‌ها و طراحی سه‌بعدی</h2></Reveal>
              <div className="grid sm:grid-cols-3 gap-3">
                {drawings.map((d, i) => (
                  <button key={i} onClick={() => openLB(drawings, i)} className="group relative overflow-hidden block">
                    <img src={d} alt={`نقشه معماری ${faNum(i + 1)}`} loading="lazy" className="w-full aspect-[4/3] object-cover img-zoom" />
                    <span className="absolute bottom-0 inset-x-0 bg-charcoal/80 text-cream text-[11px] py-2">{["پلان و نقشه‌های فنی", "جزئیات اجرایی", "اتود و طراحی سه‌بعدی"][i]}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <Reveal><h2 className="text-3xl font-black mb-8">مودبرد و متریال‌ها</h2></Reveal>
              <div className="grid grid-cols-2 gap-3">
                {p.materials.map((m) => (
                  <div key={m.name} className="border border-warm/15">
                    <span className="block h-20" style={{ background: m.color }} />
                    <span className="block px-3.5 py-2.5 text-sm font-bold">{m.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-warm/55 text-sm leading-7 mt-5">ترکیب متریال‌ها در اتاق متریال استودیو، پیش از سفارش نهایی از نزدیک بررسی و لمس می‌شود تا بافت و رنگ دقیقاً همان چیزی باشد که در طراحی سه‌بعدی دیده‌اید.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Next project */}
      <button onClick={() => go("project", next.id)} className="group block w-full relative h-[380px] overflow-hidden bg-charcoal text-right">
        <img src={next.image} alt={next.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover img-zoom img-tint opacity-70" />
        <div className="absolute inset-0 bg-burgundy-deep/55 group-hover:bg-burgundy-deep/40 transition-colors" />
        <span className="relative h-full mx-auto max-w-[1500px] px-5 md:px-10 flex flex-col justify-center">
          <span className="text-cream text-xs font-bold tracking-[0.18em] mb-3">پروژه بعدی</span>
          <span className="text-warm text-3xl md:text-5xl font-black flex items-center gap-3">{next.title} <ArrowLeft className="group-hover:-translate-x-2 transition-transform" size={34} /></span>
          <span className="text-cream/80 text-sm mt-3">{next.category} ـ {next.location}</span>
        </span>
      </button>
    </>
  );
}

/* ---------------- CURTAINS PAGE ---------------- */
function CurtainsPage({ go, curtains, openConsult, addRequest }: { go: (v: View, id?: string) => void; curtains: Curtain[]; openConsult: (t?: string, p?: string) => void; addRequest: (d: Omit<ConsultReq, "id" | "code" | "status" | "date">) => ConsultReq }) {
  const [filter, setFilter] = useState("همه مجموعه‌ها");
  const [doneCode, setDoneCode] = useState("");
  const list = curtains.filter((c) => filter === "همه مجموعه‌ها" || c.collection === filter || c.style.includes(filter));
  const submitMeasure = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const r = addRequest({
      kind: "درخواست اندازه‌گیری پرده", name: String(f.get("name") ?? ""), phone: String(f.get("phone") ?? ""),
      type: "پرده‌های خاص", location: String(f.get("city") ?? ""), area: `${String(f.get("width") ?? "")} × ${String(f.get("height") ?? "")} سانتی‌متر`,
      budget: "", services: "اندازه‌گیری حضوری", desc: String(f.get("desc") ?? ""), product: "", files: [],
    });
    setDoneCode(r.code); e.currentTarget.reset();
  };
  return (
    <>
      <PageHero tall eyebrow="بوتیک اختصاصی پرده دانژه هوم" title={<>پرده، امضای نهایی<br />هر فضاست</>} desc="مجموعه‌ای از پارچه‌های منتخب حریر، لینن، ساتن و مخمل؛ هر پرده با ابعاد دقیق پنجره شما دوخته و نصب می‌شود. چون هر سفارش اختصاصی است، به‌جای قیمت ثابت، مشاوره و استعلام دقیق ارائه می‌دهیم." image="https://images.pexels.com/photos/6528796/pexels-photo-6528796.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=2000" />
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-wrap gap-2 mb-4">
          {CURTAIN_FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2.5 text-[13px] font-bold border transition-colors ${filter === f ? "bg-burgundy text-cream border-burgundy" : "border-beige text-charcoal/65 hover:border-burgundy hover:text-burgundy"}`}>{f}</button>
          ))}
        </div>
        <p className="text-sm text-charcoal/50 mb-10">{faNum(list.length)} مدل در این مجموعه</p>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-12">
          {list.map((c, i) => (
            <Reveal key={c.id} delay={(i % 4) * 80} className={i % 4 === 1 ? "xl:mt-10" : ""}>
              <article className="group cursor-pointer" onClick={() => go("curtain", c.id)}>
                <div className="relative overflow-hidden aspect-[3/4] bg-sand">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover img-zoom img-tint" />
                  <span className="absolute top-3.5 right-3.5 bg-warm/92 text-burgundy text-[11px] font-bold px-2.5 py-1.5">{c.collection}</span>
                  <span className="absolute inset-0 bg-burgundy/85 opacity-0 group-hover:opacity-100 transition-opacity duration-500 grid place-items-center"><span className="text-cream border border-cream/70 px-5 py-2.5 text-sm font-bold">مشاهده و استعلام</span></span>
                </div>
                <div className="pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold group-hover:text-burgundy transition-colors">{c.name}</h3>
                    <span className="flex gap-1">{c.colors.slice(0, 3).map((col) => <span key={col.name} className="w-3.5 h-3.5 border border-charcoal/15" style={{ background: col.hex }} title={col.name} />)}</span>
                  </div>
                  <p className="text-[12px] text-charcoal/55 mt-1">{c.fabric} ـ {c.style}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {list.length === 0 && <p className="text-center py-16 text-charcoal/55">در این مجموعه مدلی یافت نشد؛ به‌زودی مدل‌های تازه اضافه می‌شوند.</p>}
      </section>

      {/* Fabric strip */}
      <section className="bg-burgundy text-cream">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-16">
          <h2 className="text-2xl md:text-3xl font-black mb-3">بافت را از نزدیک حس کنید</h2>
          <p className="text-cream/70 text-sm leading-7 max-w-2xl mb-9">پیش از سفارش، نمونه پارچه واقعی را در استودیو یا در محل پروژه می‌بینید؛ زیر نور واقعی خانه‌تان، کنار رنگ دیوار و مبلمان.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {curtains.slice(0, 4).map((c) => (
              <button key={c.id} onClick={() => go("curtain", c.id)} className="group relative overflow-hidden block text-right">
                <img src={c.gallery[0]} alt={c.fabric} loading="lazy" className="w-full aspect-square object-cover img-zoom" />
                <span className="absolute bottom-0 inset-x-0 bg-burgundy-deep/85 px-3.5 py-2.5 text-[12px] font-bold">{c.fabric}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Process + measurement */}
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionTag num={faNum(1)} title="مسیر سفارش پرده" />
          <Reveal><h2 className="text-3xl font-black leading-tight mb-9">از انتخاب پارچه<br />تا نصب نهایی</h2></Reveal>
          {[
            ["مشاوره و انتخاب مدل", "مدل، پارچه و رنگ را با توجه به نور و کاربری فضا انتخاب می‌کنیم."],
            ["اندازه‌گیری دقیق در محل", "تیم ما به محل می‌آید و ابعاد دقیق هر پنجره را برداشت می‌کند."],
            ["دوخت سفارشی", "پرده با چین و ارتفاع اختصاصی شما در کارگاه دوخته می‌شود."],
            ["نصب و تحویل", "نصب نهایی، تنظیم افتادگی و تحویل تمیز و بی‌نقص."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="flex gap-4 py-4 border-t border-beige last:border-b">
                <span className="w-9 h-9 shrink-0 grid place-items-center bg-burgundy text-cream text-sm font-black">{faNum(i + 1)}</span>
                <div><h3 className="font-extrabold">{t}</h3><p className="text-sm text-charcoal/55 leading-6 mt-1">{d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="lg:col-span-7">
          <div className="bg-sand/70 border border-beige/70 p-6 md:p-9">
            <h2 className="text-2xl font-black flex items-center gap-2.5 mb-2"><Ruler className="text-burgundy" size={24} /> درخواست اندازه‌گیری حضوری</h2>
            <p className="text-sm text-charcoal/60 leading-7 mb-6">فرم را تکمیل کنید؛ برای هماهنگی زمان بازدید با شما تماس می‌گیریم. اندازه‌گیری در لاهیجان و شهرهای اطراف انجام می‌شود.</p>
            {doneCode && (
              <div className="mb-5 bg-burgundy text-cream px-4 py-3.5 text-sm flex items-center gap-2.5"><Check size={17} /> درخواست شما با کد <b>{doneCode}</b> ثبت شد؛ به‌زودی تماس می‌گیریم.</div>
            )}
            <form onSubmit={submitMeasure} className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">نام و نام خانوادگی *</label><input name="name" required className="field bg-warm" placeholder="نام شما" /></div>
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">شماره تماس *</label><input name="phone" required type="tel" minLength={10} className="field bg-warm" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style={{ textAlign: "left" }} /></div>
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">شهر *</label><input name="city" required className="field bg-warm" placeholder="لاهیجان" /></div>
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">نوع فضا</label>
                <select name="desc" className="field bg-warm"><option>نشیمن و پذیرایی</option><option>اتاق خواب</option><option>آشپزخانه</option><option>فضای تجاری</option><option>چند فضا</option></select>
              </div>
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">عرض تقریبی پنجره (سانتی‌متر)</label><input name="width" type="number" min={20} className="field bg-warm" placeholder="مثلاً ۳۰۰" /></div>
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">ارتفاع تقریبی (سانتی‌متر)</label><input name="height" type="number" min={20} className="field bg-warm" placeholder="مثلاً ۲۸۰" /></div>
              <button className="sm:col-span-2 bg-burgundy text-cream py-4 font-bold text-sm hover:bg-burgundy-dark transition-colors">ثبت درخواست اندازه‌گیری</button>
            </form>
            <button onClick={() => openConsult("پرده‌های خاص")} className="mt-3 w-full border border-burgundy text-burgundy py-3.5 font-bold text-sm hover:bg-burgundy hover:text-cream transition-colors">یا مستقیم مشاوره پرده بگیرید</button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- CURTAIN DETAIL ---------------- */
function CurtainDetail({ curtain: c, all, go, openLB, openConsult }: { curtain: Curtain; all: Curtain[]; go: (v: View, id?: string) => void; openLB: (i: string[], n?: number) => void; openConsult: (t?: string, p?: string) => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [color, setColor] = useState(c.colors[0]);
  const [w, setW] = useState(300);
  const [h, setH] = useState(280);
  useEffect(() => { setImgIdx(0); setColor(c.colors[0]); }, [c.id, c.colors]);
  const area = (w * h) / 10000;
  const fabricMeters = (w / 100) * 2.2;
  const related = all.filter((x) => x.id !== c.id && x.collection === c.collection).concat(all.filter((x) => x.id !== c.id && x.collection !== c.collection)).slice(0, 4);
  const inquiryMsg = `سلام، برای پرده «${c.name}» از بوتیک دانژه هوم استعلام قیمت می‌خواهم.\nرنگ انتخابی: ${color.name}\nابعاد تقریبی: ${faNum(w)} × ${faNum(h)} سانتی‌متر\nلطفاً قیمت و شرایط سفارش را اعلام کنید.`;
  return (
    <>
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 pt-28 md:pt-36 pb-20">
        <button onClick={() => go("curtains")} className="text-burgundy text-xs font-bold inline-flex items-center gap-2 mb-8 hover:gap-3 transition-all"><ChevronRight size={15} /> بازگشت به بوتیک پرده</button>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden bg-sand cursor-pointer group" onClick={() => openLB(c.gallery, imgIdx)}>
              <img key={imgIdx} src={c.gallery[imgIdx]} alt={c.name} className="w-full aspect-[4/5] md:aspect-[5/6] object-cover img-tint lb-in" />
              <span className="absolute bottom-4 right-4 bg-warm/90 text-charcoal text-[11px] font-bold px-3 py-1.5 inline-flex items-center gap-1.5"><Eye size={13} /> بزرگ‌نمایی</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-3">
              {c.gallery.map((g, i) => (
                <button key={i} onClick={() => setImgIdx(i)} className={`overflow-hidden border-2 transition-colors ${i === imgIdx ? "border-burgundy" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={g} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-burgundy text-xs font-bold tracking-[0.15em] mb-3">{c.collection} ـ {c.style}</p>
            <h1 className="text-3xl md:text-[42px] font-black leading-tight">{c.name}</h1>
            <p className="text-charcoal/60 leading-8 mt-5 text-[15px]">{c.description}</p>

            <dl className="grid grid-cols-3 gap-px bg-beige/60 border border-beige/60 mt-8 text-center">
              {[["جنس پارچه", c.fabric], ["میزان عبور نور", c.opacity], ["سبک", c.style]].map(([k, v]) => (
                <div key={k} className="bg-warm py-4 px-2"><dt className="text-[11px] text-charcoal/50 mb-1">{k}</dt><dd className="text-[13px] font-extrabold">{v}</dd></div>
              ))}
            </dl>

            <div className="mt-8">
              <p className="text-sm font-bold mb-3">رنگ انتخابی: <span className="text-burgundy">{color.name}</span></p>
              <div className="flex flex-wrap gap-2.5">
                {c.colors.map((col) => (
                  <button key={col.name} onClick={() => setColor(col)} title={col.name} aria-label={col.name} className={`w-11 h-11 border-2 transition-all ${color.name === col.name ? "border-burgundy scale-110" : "border-charcoal/15 hover:border-burgundy/50"}`} style={{ background: col.hex }}>
                    {color.name === col.name && <Check size={16} className="mx-auto text-charcoal/70 mix-blend-difference invert" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-sand/70 border border-beige/70 p-5">
              <p className="font-extrabold flex items-center gap-2 mb-4"><Ruler size={18} className="text-burgundy" /> محاسبه تقریبی ابعاد سفارشی</p>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-bold text-charcoal/60 block mb-1.5">عرض پنجره (سانتی‌متر)</label><input type="number" min={30} value={w} onChange={(e) => setW(Number(e.target.value) || 0)} className="field bg-warm" /></div>
                <div><label className="text-xs font-bold text-charcoal/60 block mb-1.5">ارتفاع (سانتی‌متر)</label><input type="number" min={30} value={h} onChange={(e) => setH(Number(e.target.value) || 0)} className="field bg-warm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4 text-center">
                <div className="bg-warm border border-beige py-3"><p className="text-[11px] text-charcoal/50">مساحت تقریبی</p><p className="font-black text-burgundy">{faNum(Math.round(area * 10) / 10)} متر مربع</p></div>
                <div className="bg-warm border border-beige py-3"><p className="text-[11px] text-charcoal/50">پارچه پیشنهادی با چین</p><p className="font-black text-burgundy">حدود {faNum(Math.round(fabricMeters * 10) / 10)} متر</p></div>
              </div>
              <p className="text-[11px] text-charcoal/45 mt-3 leading-5">برآورد بالا تقریبی است؛ قیمت نهایی پس از اندازه‌گیری دقیق و انتخاب نهایی پارچه اعلام می‌شود.</p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-2.5 mt-7">
              {c.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm text-charcoal/70"><Check size={15} className="text-burgundy shrink-0" />{f}</li>)}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a href={waLink(inquiryMsg)} target="_blank" rel="noreferrer" className="flex-1 bg-burgundy text-cream py-4 font-bold text-sm text-center inline-flex items-center justify-center gap-2 hover:bg-burgundy-dark transition-colors"><MessageCircle size={17} /> استعلام قیمت در واتس‌اپ</a>
              <button onClick={() => openConsult("پرده‌های خاص", `${c.name} ـ ${color.name}`)} className="flex-1 border border-burgundy text-burgundy py-4 font-bold text-sm hover:bg-burgundy hover:text-cream transition-colors">درخواست اندازه‌گیری و سفارش</button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand/60 border-t border-beige/50">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-20">
          <SectionTag num={faNum(2)} title="هماهنگی در دکوراسیون" />
          <Reveal><h2 className="text-3xl font-black mb-4">پرده‌هایی که کنار هم می‌نشینند</h2></Reveal>
          <p className="text-charcoal/55 text-sm mb-10 max-w-xl leading-7">اگر برای چند فضا پرده می‌خواهید، تیم دانژه هوم ترکیب پارچه و رنگ‌ها را یکپارچه پیشنهاد می‌دهد.</p>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-10">
            {related.map((r) => (
              <article key={r.id} className="group cursor-pointer" onClick={() => go("curtain", r.id)}>
                <div className="overflow-hidden aspect-[3/4] bg-sand relative">
                  <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover img-zoom img-tint" />
                  <span className="absolute top-3 right-3 bg-warm/92 text-burgundy text-[11px] font-bold px-2.5 py-1">{r.collection}</span>
                </div>
                <h3 className="font-extrabold mt-3 group-hover:text-burgundy transition-colors">{r.name}</h3>
                <p className="text-[12px] text-charcoal/55 mt-0.5">{r.fabric} ـ {r.style}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- SERVICES PAGE ---------------- */
function ServicesPage({ openConsult }: { openConsult: (t?: string, p?: string) => void }) {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero eyebrow="خدمات معماری دانژه هوم" title={<>هر خدمتی که فضای شما<br />نیاز دارد</>} desc="از نخستین مشاوره و اسکیس تا تحویل کلید و نصب پرده؛ هفت خدمت تخصصی، در یک مسیر یکپارچه و شفاف." image="https://images.pexels.com/photos/4458193/pexels-photo-4458193.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=1600" />
      <section className="mx-auto max-w-[1200px] px-5 md:px-10 py-16 md:py-24">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 40}>
            <div className={`border-t ${i === SERVICES.length - 1 ? "border-b" : ""} border-beige`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 py-6 text-right group">
                <span className="flex items-baseline gap-4">
                  <span className="text-xs font-black text-burgundy">{faNum(i + 1)}</span>
                  <span className={`text-xl md:text-2xl font-extrabold transition-colors ${open === i ? "text-burgundy" : "group-hover:text-burgundy"}`}>{s.title}</span>
                </span>
                <span className={`w-9 h-9 shrink-0 grid place-items-center border transition-all ${open === i ? "bg-burgundy text-cream border-burgundy rotate-45" : "border-beige text-charcoal/60"}`}><Plus size={17} /></span>
              </button>
              <div className={`overflow-hidden transition-all duration-600 ${open === i ? "max-h-[560px] opacity-100 pb-8" : "max-h-0 opacity-0"}`}>
                <div className="grid md:grid-cols-12 gap-6 pr-9">
                  <img src={s.image} alt={s.title} loading="lazy" className="md:col-span-5 w-full aspect-[16/10] object-cover img-tint" />
                  <div className="md:col-span-7">
                    <p className="text-charcoal/65 leading-8 text-[15px]">{s.desc}</p>
                    <p className="text-xs font-bold text-burgundy mt-5 mb-2.5">خروجی‌های این خدمت</p>
                    <div className="flex flex-wrap gap-2">
                      {s.deliverables.map((d) => <span key={d} className="bg-cream/50 border border-beige px-3 py-1.5 text-[12px] font-medium">{d}</span>)}
                    </div>
                    <button onClick={() => openConsult(s.title)} className="mt-6 bg-burgundy text-cream px-6 py-3 text-sm font-bold hover:bg-burgundy-dark transition-colors">درخواست {s.title}</button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
        <div className="mt-16 bg-burgundy text-cream p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black mb-2">نمی‌دانید از کجا شروع کنید؟</h2>
            <p className="text-cream/75 text-sm leading-7">در یک جلسه مشاوره، مسیر درست پروژه‌تان را مشخص می‌کنیم.</p>
          </div>
          <button onClick={() => openConsult("مشاوره معماری")} className="bg-cream text-burgundy px-8 py-4 font-bold text-sm shrink-0 hover:bg-warm transition-colors">رزرو جلسه مشاوره</button>
        </div>
      </section>
    </>
  );
}

/* ---------------- ABOUT ---------------- */
function AboutPage({ go, openLB }: { go: (v: View, id?: string) => void; openLB: (i: string[], n?: number) => void }) {
  const studioImgs = [
    "https://images.pexels.com/photos/8470062/pexels-photo-8470062.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    "https://images.pexels.com/photos/6568691/pexels-photo-6568691.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    "https://images.pexels.com/photos/9616959/pexels-photo-9616959.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    "https://images.pexels.com/photos/4458205/pexels-photo-4458205.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
  ];
  return (
    <>
      <PageHero tall eyebrow="درباره گروه معماری دانژه هوم" title={<>استودیویی در دل<br />سبز گیلان</>} desc="دانژه هوم در لاهیجان متولد شد؛ شهری که میان جنگل و دریا، نور و رطوبت، الهام‌بخش هر طراحی ماست." image="https://images.pexels.com/photos/8470062/pexels-photo-8470062.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=2000" />
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <SectionTag num={faNum(1)} title="فلسفه ما" />
            <Reveal><h2 className="text-3xl md:text-[42px] font-black leading-[1.4]">معماری خوب، از <span className="text-burgundy">زندگی آدم‌ها</span> شروع می‌شود؛ نه از فرم.</h2></Reveal>
            <Reveal delay={100}><p className="mt-6 text-charcoal/65 leading-9 text-[15px]">ما باور داریم هر فضا باید داستان ساکنانش را بگوید. به همین دلیل پیش از هر خطی روی کاغذ، گوش می‌دهیم: صبح‌تان چطور شروع می‌شود؟ مهمان‌هایتان کجا می‌نشینند؟ نور عصر را چطور دوست دارید؟ پاسخ این پرسش‌ها، کانسپت هر پروژه دانژه هوم است.</p></Reveal>
            <Reveal delay={140}><p className="mt-4 text-charcoal/65 leading-9 text-[15px]">تجربه ما در طراحی معماری ویلا و خانه، طراحی داخلی مسکونی و تجاری، بازسازی و اجرای یکپارچه پروژه‌هاست؛ در کنار بوتیک پرده‌های خاص که آخرین لایه نور و آرامش را به هر فضا اضافه می‌کند.</p></Reveal>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {studioImgs.map((im, i) => (
              <Reveal key={i} img delay={i * 90} className={i % 2 ? "mt-8" : ""}>
                <button onClick={() => openLB(studioImgs, i)} className="block w-full overflow-hidden group relative">
                  <img src={im} alt="تصویر استودیو دانژه هوم" loading="lazy" className="w-full aspect-[4/5] object-cover img-zoom img-tint" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-px bg-beige/60 border border-beige/60 mt-20">
          {[
            ["شنیدن پیش از طراحی", "هر پروژه با گفت‌وگو و شناخت سبک زندگی شروع می‌شود."],
            ["صداقت متریال", "چوب، سنگ و پارچه باید همان باشند که دیده می‌شوند؛ بدون تظاهر."],
            ["نور، ستاره صحنه", "نور طبیعی گیلان را با طراحی و پرده، لایه‌لایه مدیریت می‌کنیم."],
            ["تعهد تا تحویل", "از ایده تا کلید، یک تیم مسئول کل مسیر است."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="bg-warm p-6">
              <span className="text-burgundy font-black text-sm">{faNum(i + 1)}</span>
              <h3 className="font-extrabold mt-3 mb-2">{t}</h3>
              <p className="text-[13px] text-charcoal/55 leading-6">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand/60 border-y border-beige/50">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-20 md:py-28">
          <SectionTag num={faNum(2)} title="تیم استودیو" />
          <Reveal><h2 className="text-3xl md:text-5xl font-black mb-4">آدم‌هایی که پشت هر فضا هستند</h2></Reveal>
          <p className="text-sm text-charcoal/55 max-w-2xl leading-7 mb-10">نام‌ها و تصاویر زیر نمونه‌اند و پس از تأیید رسمی استودیو با اعضای واقعی تیم به‌روزرسانی می‌شوند؛ ساختار و نقش‌ها، چارچوب واقعی همکاری ماست.</p>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-12">
            {TEAM.map((m, i) => (
              <Reveal key={m.role} delay={i * 90} className={i % 2 ? "xl:mt-10" : ""}>
                <div className="group">
                  <div className="relative overflow-hidden aspect-[3/4] bg-sand">
                    <img src={m.image} alt={m.role} loading="lazy" className="h-full w-full object-cover img-zoom img-tint" />
                    <span className="absolute top-3 right-3 bg-charcoal/70 text-warm text-[10px] px-2 py-1">تصویر نمونه</span>
                    <span className="absolute bottom-0 inset-x-0 h-1.5 bg-burgundy scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-500" />
                  </div>
                  <h3 className="font-extrabold text-lg mt-4">{m.role}</h3>
                  <p className="text-[13px] text-charcoal/55 leading-6 mt-1.5">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid lg:grid-cols-12 gap-10 items-center bg-burgundy text-cream p-8 md:p-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl md:text-4xl font-black leading-snug mb-4">روش کار ما ساده است:<br />شفاف، مرحله‌به‌مرحله، بدون غافلگیری.</h2>
              <p className="text-cream/75 leading-8 text-[15px]">در هر مرحله می‌دانید چه اتفاقی می‌افتد، چه زمانی تمام می‌شود و هزینه‌ها در چه مسیری خرج می‌شوند. گزارش تصویری پیشرفت کار، بخشی از تعهد ماست.</p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button onClick={() => go("services")} className="flex-1 bg-cream text-burgundy py-4 font-bold text-sm hover:bg-warm transition-colors">مشاهده روش اجرا</button>
              <button onClick={() => go("contact")} className="flex-1 border border-cream/50 py-4 font-bold text-sm hover:bg-cream hover:text-burgundy transition-colors">تماس با استودیو</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- CONTACT ---------------- */
function ContactPage({ addRequest, contactInfo }: { addRequest: (d: Omit<ConsultReq, "id" | "code" | "status" | "date">) => ConsultReq; contactInfo: ContactInfo }) {
  const [files, setFiles] = useState<string[]>([]);
  const [done, setDone] = useState<ConsultReq | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const services = f.getAll("svc").map(String).join(" ـ ");
    const req = addRequest({
      kind: "فرم تماس و مشاوره", name: String(f.get("name") ?? ""), phone: String(f.get("phone") ?? ""),
      type: String(f.get("ptype") ?? ""), location: String(f.get("location") ?? ""), area: String(f.get("area") ?? ""),
      budget: String(f.get("budget") ?? ""), services, desc: String(f.get("desc") ?? ""), product: "", files,
    });
    setDone(req);
  };
  const inputCls = "field bg-warm";
  const lbl = "text-xs font-bold block mb-1.5 text-charcoal/70";
  return (
    <>
      <PageHero eyebrow="تماس با دانژه هوم" title={<>گفت‌وگو را شروع کنیم</>} desc="فرم مشاوره را کامل کنید یا مستقیم در واتس‌اپ و اینستاگرام پیام بدهید؛ در اولین فرصت پاسخ‌گو هستیم." image="https://images.pexels.com/photos/8082330/pexels-photo-8082330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=2000" />
      <section className="mx-auto max-w-[1500px] px-5 md:px-10 py-16 md:py-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-4">
          <a href={waLink("سلام، برای مشاوره پروژه با استودیو دانژه هوم تماس گرفتم.")} target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-burgundy text-cream p-5 hover:bg-burgundy-dark transition-colors">
            <span className="w-12 h-12 grid place-items-center border border-cream/40 shrink-0"><MessageCircle size={21} /></span>
            <span><span className="block font-extrabold">واتس‌اپ استودیو</span><span className="block text-cream/70 text-xs mt-0.5">پاسخ سریع برای مشاوره و استعلام پرده</span></span>
          </a>
          <a href={contactInfo.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 border border-beige p-5 hover:border-burgundy transition-colors bg-warm">
            <span className="w-12 h-12 grid place-items-center bg-cream/60 text-burgundy shrink-0"><Instagram size={21} /></span>
            <span><span className="block font-extrabold">اینستاگرام</span><span className="block text-charcoal/55 text-xs mt-0.5" dir="ltr" style={{ textAlign: "right" }}>{INSTAGRAM_HANDLE}</span></span>
          </a>
          <div className="flex items-center gap-4 border border-beige p-5 bg-warm">
            <span className="w-12 h-12 grid place-items-center bg-cream/60 text-burgundy shrink-0"><Phone size={20} /></span>
            <span><span className="block font-extrabold">تلفن استودیو</span><span className="block text-charcoal/55 text-xs mt-0.5">{contactInfo.phone} <span className="text-charcoal/40">(شماره نمونه)</span></span></span>
          </div>
          <div className="border border-beige bg-warm">
            <div className="p-5 flex gap-3">
              <MapPin size={19} className="text-burgundy shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-sm">آدرس استودیو</p>
                <p className="text-[13px] text-charcoal/60 leading-6 mt-1">{contactInfo.address}</p>
                <p className="text-[11px] text-charcoal/45 mt-1 flex items-center gap-1.5"><Clock size={12} /> برای بازدید حضوری، پیش از مراجعه هماهنگ کنید.</p>
              </div>
            </div>
            <iframe title="نقشه موقعیت استودیو در لاهیجان" src="https://maps.google.com/maps?q=%D9%84%D8%A7%D9%87%DB%8C%D8%AC%D8%A7%D9%86&t=&z=13&ie=UTF8&iwloc=&output=embed" loading="lazy" className="w-full h-[240px] grayscale sepia-[0.25] border-t border-beige/60" />
          </div>
        </div>

        <div className="lg:col-span-8">
          {done ? (
            <div className="border border-beige bg-sand/60 p-10 text-center">
              <span className="mx-auto w-16 h-16 grid place-items-center rounded-full bg-burgundy text-cream mb-5"><Check size={28} /></span>
              <h2 className="text-2xl font-black mb-2">درخواست شما ثبت شد</h2>
              <p className="text-charcoal/60 text-sm leading-7">کد پیگیری <b className="text-burgundy">{done.code}</b> برای شماست. تیم دانژه هوم پس از بررسی، با شما تماس می‌گیرد.</p>
              <div className="flex flex-wrap justify-center gap-3 mt-7">
                <a href={waLink(`سلام، من ${done.name} هستم. فرم مشاوره را با کد ${done.code} ثبت کردم.`)} target="_blank" rel="noreferrer" className="bg-burgundy text-cream px-6 py-3.5 text-sm font-bold inline-flex items-center gap-2"><MessageCircle size={16} /> پیگیری در واتس‌اپ</a>
                <button onClick={() => setDone(null)} className="border border-beige px-6 py-3.5 text-sm font-bold bg-warm">ثبت درخواست جدید</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="border border-beige bg-warm p-6 md:p-9">
              <h2 className="text-2xl font-black mb-1">فرم درخواست مشاوره</h2>
              <p className="text-sm text-charcoal/55 mb-7">هرچه دقیق‌تر بنویسید، پیشنهاد ما دقیق‌تر خواهد بود.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className={lbl}>نام و نام خانوادگی *</label><input name="name" required className={inputCls} placeholder="نام شما" /></div>
                <div><label className={lbl}>شماره تماس *</label><input name="phone" required type="tel" minLength={10} className={inputCls} placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style={{ textAlign: "left" }} /></div>
                <div><label className={lbl}>نوع پروژه *</label>
                  <select name="ptype" required className={inputCls}><option value="">انتخاب کنید</option><option>مسکونی ـ ویلا</option><option>مسکونی ـ آپارتمان</option><option>تجاری</option><option>بازسازی</option><option>پرده و دکوراسیون</option><option>سایر</option></select></div>
                <div><label className={lbl}>موقعیت پروژه</label><input name="location" className={inputCls} placeholder="شهر / منطقه" /></div>
                <div><label className={lbl}>متراژ تقریبی (متر مربع)</label><input name="area" className={inputCls} placeholder="مثلاً ۱۵۰" /></div>
                <div><label className={lbl}>بودجه تقریبی</label>
                  <select name="budget" className={inputCls}><option value="">انتخاب کنید (اختیاری)</option><option>کمتر از ۲۰۰ میلیون تومان</option><option>۲۰۰ تا ۵۰۰ میلیون تومان</option><option>۵۰۰ میلیون تا ۱ میلیارد تومان</option><option>بیش از ۱ میلیارد تومان</option><option>هنوز مشخص نیست</option></select></div>
              </div>
              <div className="mt-5">
                <p className={lbl}>خدمات موردنیاز</p>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <label key={s.title} className="cursor-pointer">
                      <input type="checkbox" name="svc" value={s.title} className="peer sr-only" />
                      <span className="inline-block border border-beige px-3.5 py-2 text-[12px] font-bold text-charcoal/60 peer-checked:bg-burgundy peer-checked:text-cream peer-checked:border-burgundy transition-colors">{s.title}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-5"><label className={lbl}>توضیحات پروژه</label><textarea name="desc" rows={4} className={`${inputCls} resize-none`} placeholder="از ایده، سبک موردعلاقه و ددلاین احتمالی بنویسید..." /></div>
              <div className="mt-5">
                <p className={lbl}>ارسال تصویر یا نقشه (اختیاری)</p>
                <label className="border border-dashed border-beige hover:border-burgundy transition-colors bg-sand/50 px-5 py-6 flex flex-col items-center gap-2 cursor-pointer text-center">
                  <Upload size={22} className="text-burgundy" />
                  <span className="text-sm font-bold">تصاویر فضا یا پلان را انتخاب کنید</span>
                  <span className="text-[11px] text-charcoal/45">فرمت‌های تصویری و PDF ـ در این نسخه نمونه، نام فایل‌ها ثبت می‌شود</span>
                  <input type="file" multiple accept="image/*,.pdf,.dwg" className="hidden" onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))} />
                </label>
                {files.length > 0 && <p className="mt-2.5 text-[12px] text-charcoal/60">{faNum(files.length)} فایل انتخاب شد: {files.join(" ـ ")}</p>}
              </div>
              <button className="w-full bg-burgundy text-cream py-4 font-bold text-sm mt-7 hover:bg-burgundy-dark transition-colors">ارسال درخواست مشاوره</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

/* ---------------- ADMIN ---------------- */
function AdminPage({ requests, setRequests, projects, setFeaturedMap, curtains, setExtraCurtains, contactInfo, setContactInfo, go }: {
  requests: ConsultReq[]; setRequests: (r: ConsultReq[] | ((p: ConsultReq[]) => ConsultReq[])) => void;
  projects: Project[]; setFeaturedMap: (m: Record<string, boolean> | ((p: Record<string, boolean>) => Record<string, boolean>)) => void;
  curtains: Curtain[]; setExtraCurtains: (c: Curtain[] | ((p: Curtain[]) => Curtain[])) => void;
  contactInfo: ContactInfo; setContactInfo: (c: ContactInfo) => void; go: (v: View, id?: string) => void;
}) {
  const [tab, setTab] = useState("requests");
  const [form, setForm] = useState({ name: "", collection: "مدرن", fabric: "", style: "مدرن", desc: "" });
  const custom = curtains.filter((c) => !CURTAINS.some((o) => o.id === c.id));
  const addCurtain = (e: FormEvent) => {
    e.preventDefault(); if (!form.name.trim()) return;
    const nc: Curtain = {
      id: `custom-${Date.now()}`, name: form.name, collection: form.collection, style: form.style,
      fabric: form.fabric || "پارچه منتخب", opacity: "قابل تنظیم با آستر", image: CURTAINS[1].image, gallery: CURTAINS[1].gallery,
      description: form.desc || "مدل تازه افزوده‌شده از پنل مدیریت محتوا؛ جزئیات و تصاویر رسمی به‌زودی تکمیل می‌شود.",
      colors: [{ name: "کرم نود", hex: "#E6D5C3" }, { name: "بژ", hex: "#D0C2B4" }, { name: "بورگاندی", hex: "#601D32" }],
      features: ["دوخت سفارشی", "اندازه‌گیری در محل", "نصب نهایی"], sample: true,
    };
    setExtraCurtains((prev) => [nc, ...prev]); setForm({ name: "", collection: "مدرن", fabric: "", style: "مدرن", desc: "" });
  };
  const tabs = [
    ["requests", `درخواست‌ها (${faNum(requests.length)})`],
    ["projects", `پروژه‌ها (${faNum(projects.length)})`],
    ["curtains", `پرده‌ها (${faNum(curtains.length)})`],
    ["contact", "اطلاعات تماس"],
  ] as const;
  return (
    <section className="mx-auto max-w-[1300px] px-5 md:px-10 pt-28 md:pt-36 pb-24">
      <p className="text-burgundy text-xs font-bold tracking-[0.15em] mb-2">پنل مدیریت محتوا ـ نسخه نمایشی</p>
      <h1 className="text-3xl md:text-4xl font-black mb-3">مدیریت استودیو دانژه هوم</h1>
      <p className="text-sm text-charcoal/55 leading-7 max-w-2xl mb-8">درخواست‌های مشاوره، پروژه‌های ویژه صفحه اصلی، مدل‌های پرده و اطلاعات تماس از اینجا مدیریت می‌شوند. تغییرات در مرورگر شما ذخیره می‌شود و در نسخه نهایی به دیتابیس استودیو متصل خواهد شد.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-beige/60 border border-beige/60 mb-8 text-center">
        {[[faNum(requests.length), "درخواست ثبت‌شده"], [faNum(projects.filter((p) => p.featured).length), "پروژه ویژه صفحه اصلی"], [faNum(curtains.length), "مدل پرده در بوتیک"], [faNum(requests.filter((r) => r.status === "جدید").length), "درخواست جدید"]].map(([n, l]) => (
          <div key={l} className="bg-warm py-5"><p className="text-2xl font-black text-burgundy">{n}</p><p className="text-[12px] text-charcoal/55 mt-1">{l}</p></div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-5 py-3 text-sm font-bold border transition-colors ${tab === k ? "bg-burgundy text-cream border-burgundy" : "border-beige text-charcoal/65 hover:border-burgundy hover:text-burgundy"}`}>{label}</button>
        ))}
      </div>

      {tab === "requests" && (
        <div className="space-y-4">
          {requests.length === 0 && <div className="border border-dashed border-beige py-16 text-center text-charcoal/55 text-sm">هنوز درخواستی ثبت نشده است. از فرم تماس یا بوتیک پرده یک درخواست آزمایشی ثبت کنید.</div>}
          {requests.map((r) => (
            <div key={r.id} className="border border-beige bg-warm p-5 flex flex-col md:flex-row gap-4 md:items-center justify-between">
              <div className="min-w-0">
                <p className="font-extrabold flex flex-wrap items-center gap-2">{r.name} <span className="text-[11px] bg-cream/70 text-burgundy px-2 py-0.5 font-bold">{r.kind}</span><span className="text-[11px] text-charcoal/40">{r.code} ـ {r.date}</span></p>
                <p className="text-[13px] text-charcoal/55 mt-1.5 leading-6">{r.phone}{r.type ? ` ـ ${r.type}` : ""}{r.location ? ` ـ ${r.location}` : ""}{r.area ? ` ـ ${r.area}` : ""}{r.product ? ` ـ ${r.product}` : ""}</p>
                {r.desc && <p className="text-[13px] text-charcoal/55 mt-1">{r.desc}</p>}
                {r.files.length > 0 && <p className="text-[11px] text-burgundy mt-1">فایل‌های پیوست: {r.files.join("، ")}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select value={r.status} onChange={(e) => setRequests((prev) => prev.map((x) => x.id === r.id ? { ...x, status: e.target.value } : x))} className="border border-beige px-3 py-2.5 text-[13px] bg-warm font-bold">
                  <option>جدید</option><option>در حال پیگیری</option><option>پاسخ داده شد</option><option>تبدیل به پروژه شد</option>
                </select>
                <button aria-label="حذف درخواست" onClick={() => setRequests((prev) => prev.filter((x) => x.id !== r.id))} className="w-10 h-10 grid place-items-center border border-beige text-charcoal/50 hover:text-burgundy hover:border-burgundy transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "projects" && (
        <div className="space-y-3">
          {projects.map((p) => (
            <div key={p.id} className="border border-beige bg-warm p-4 flex items-center gap-4">
              <img src={p.image} alt={p.title} className="w-20 h-14 object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-extrabold truncate">{p.title}</p>
                <p className="text-[12px] text-charcoal/50">{p.category} ـ {p.location} ـ {p.status}</p>
              </div>
              <button onClick={() => go("project", p.id)} className="hidden sm:inline-flex border border-beige px-3.5 py-2 text-[12px] font-bold hover:border-burgundy hover:text-burgundy">مشاهده</button>
              <button onClick={() => setFeaturedMap((m) => ({ ...m, [p.id]: !p.featured }))} className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-bold transition-colors ${p.featured ? "bg-burgundy text-cream" : "border border-beige text-charcoal/55 hover:border-burgundy hover:text-burgundy"}`}>
                <Star size={14} fill={p.featured ? "currentColor" : "none"} /> {p.featured ? "ویژه صفحه اصلی" : "افزودن به ویژه‌ها"}
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "curtains" && (
        <div className="grid lg:grid-cols-12 gap-8">
          <form onSubmit={addCurtain} className="lg:col-span-5 border border-beige bg-sand/60 p-6 h-fit">
            <h2 className="font-extrabold text-lg mb-4">افزودن مدل پرده تازه</h2>
            <div className="space-y-3.5">
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">نام مدل *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="field bg-warm" placeholder="مثلاً حریر بهار" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">مجموعه</label><select value={form.collection} onChange={(e) => setForm({ ...form, collection: e.target.value })} className="field bg-warm">{CURTAIN_FILTERS.slice(1).map((f) => <option key={f}>{f}</option>)}</select></div>
                <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">سبک</label><input value={form.style} onChange={(e) => setForm({ ...form, style: e.target.value })} className="field bg-warm" /></div>
              </div>
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">جنس پارچه</label><input value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })} className="field bg-warm" placeholder="مثلاً لینن طبیعی" /></div>
              <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">توضیح کوتاه</label><textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} rows={3} className="field bg-warm resize-none" /></div>
              <button className="w-full bg-burgundy text-cream py-3.5 font-bold text-sm">افزودن به بوتیک</button>
            </div>
          </form>
          <div className="lg:col-span-7 space-y-3">
            {curtains.map((c) => (
              <div key={c.id} className="border border-beige bg-warm p-4 flex items-center gap-4">
                <img src={c.image} alt={c.name} className="w-14 h-[72px] object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-extrabold truncate">{c.name} {custom.some((x) => x.id === c.id) && <span className="text-[10px] bg-burgundy text-cream px-1.5 py-0.5 align-middle">افزوده‌شده</span>}</p>
                  <p className="text-[12px] text-charcoal/50">{c.collection} ـ {c.fabric}</p>
                </div>
                <button onClick={() => go("curtain", c.id)} className="border border-beige px-3.5 py-2 text-[12px] font-bold hover:border-burgundy hover:text-burgundy">مشاهده</button>
                {custom.some((x) => x.id === c.id) && (
                  <button aria-label="حذف مدل" onClick={() => setExtraCurtains((prev) => prev.filter((x) => x.id !== c.id))} className="w-9 h-9 grid place-items-center border border-beige text-charcoal/50 hover:text-burgundy hover:border-burgundy"><Trash2 size={15} /></button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "contact" && (
        <form onSubmit={(e) => { e.preventDefault(); }} className="border border-beige bg-warm p-6 md:p-8 max-w-2xl">
          <h2 className="font-extrabold text-lg mb-5">اطلاعات تماس و لینک‌ها</h2>
          <div className="space-y-4">
            <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">شماره تماس نمایشی</label><input value={contactInfo.phone} onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })} className="field" /></div>
            <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">آدرس استودیو</label><input value={contactInfo.address} onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })} className="field" /></div>
            <div><label className="text-xs font-bold block mb-1.5 text-charcoal/70">لینک اینستاگرام</label><input value={contactInfo.instagram} onChange={(e) => setContactInfo({ ...contactInfo, instagram: e.target.value })} dir="ltr" style={{ textAlign: "left" }} className="field" /></div>
          </div>
          <p className="flex items-center gap-2 text-[12px] text-burgundy font-bold mt-5"><Check size={15} /> تغییرات بلافاصله در فوتر و صفحه تماس اعمال و در مرورگر ذخیره می‌شوند.</p>
          <div className="grid sm:grid-cols-3 gap-3 mt-6">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="border border-beige py-3 text-center text-sm font-bold hover:border-burgundy hover:text-burgundy">اینستاگرام رسمی</a>
            <a href={waLink("سلام، از پنل مدیریت دانژه هوم پیام می‌دهم.")} target="_blank" rel="noreferrer" className="border border-beige py-3 text-center text-sm font-bold hover:border-burgundy hover:text-burgundy">تست واتس‌اپ</a>
            <button type="button" onClick={() => go("home")} className="bg-burgundy text-cream py-3 text-sm font-bold">بازگشت به سایت</button>
          </div>
        </form>
      )}
    </section>
  );
}
