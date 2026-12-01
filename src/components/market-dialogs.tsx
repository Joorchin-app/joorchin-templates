"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, CheckCheck, CircleCheck, Leaf, LoaderCircle, MapPin, Minus, PackageCheck, Plus, ShieldCheck, Snowflake, Truck } from "lucide-react";
import Dialog from "./dialog";
import { deliveryAreas, deliveryAreasFa, deliveryDates, deliverySlots, money, type Language, type Product } from "@/lib/catalog";
import { image } from "@/lib/images";
import type { DeliverySelection, OrderConfirmation } from "@/lib/types";
import type { OrderItem } from "@/db/schema";

type CommonProps = { open: boolean; onClose: () => void; lang: Language };

export function DeliveryDialog({ open, onClose, lang, delivery, onSave }: CommonProps & { delivery: DeliverySelection; onSave: (value: DeliverySelection) => void }) {
  const [draft, setDraft] = useState(delivery);
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  const dates = deliveryDates();
  useEffect(() => { if (open) setDraft({ ...delivery, date: dates.includes(delivery.date) ? delivery.date : dates[0] }); }, [open, delivery]); // eslint-disable-line react-hooks/exhaustive-deps
  return <Dialog open={open} onClose={onClose} title={tr("A little closer to fresh", "یک قدم نزدیک‌تر به تازگی")} closeLabel={tr("Close", "بستن")}><form className="dialog-body" onSubmit={(event) => { event.preventDefault(); onSave(draft); onClose(); }}><div className="dialog-illustration"><Truck size={39} strokeWidth={1.3} /><span className="little-spark">✳</span></div><p className="dialog-description">{tr("Fresh picks, delivered chilled to your neighborhood. Choose a time that fits your day.", "محصولات تازه، با زنجیره سرد تا محله شما. زمانی را انتخاب کنید که با برنامه روزتان هماهنگ باشد.")}</p><div className="delivery-fee-note"><Check size={16} />{tr("Free delivery on orders of 200 AED or more. Otherwise, 15 AED.", "ارسال رایگان برای سفارش‌های ۲۰۰ درهم و بیشتر؛ سایر سفارش‌ها ۱۵ درهم.")}</div><div className="form-grid"><label className="field full-field">{tr("Your neighborhood in Dubai", "محله شما در دبی")}<select required value={draft.area} onChange={(e) => setDraft({ ...draft, area: e.target.value })}><option value="" disabled>{tr("Choose your neighborhood", "محله خود را انتخاب کنید")}</option>{deliveryAreas.map((area) => <option key={area} value={area}>{lang === "fa" ? deliveryAreasFa[area] : area}</option>)}</select></label><label className="field">{tr("Delivery day", "روز تحویل")}<select value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })}>{dates.map((date) => <option key={date} value={date}>{new Date(`${date}T12:00:00`).toLocaleDateString(lang === "fa" ? "fa-IR" : "en-GB", { weekday: "short", month: "short", day: "numeric" })}</option>)}</select></label><label className="field">{tr("Time slot", "بازه زمانی")}<select dir="ltr" value={draft.slot} onChange={(e) => setDraft({ ...draft, slot: e.target.value })}>{deliverySlots.map((slot) => <option key={slot}>{slot}</option>)}</select></label></div><button className="primary-button full-width" type="submit">{tr("Save my delivery preferences", "ذخیره زمان و محل تحویل")}<ArrowRight size={18} /></button><p className="secure-note"><Snowflake size={14} />{tr("Always chilled. Never a compromise.", "همیشه خنک، همیشه باکیفیت.")}</p></form></Dialog>;
}

export function ProductDialog({ product, onClose, lang, onAdd }: { product: Product | null; onClose: () => void; lang: Language; onAdd: (id: string, quantity: number) => void }) {
  const [quantity, setQuantity] = useState(1);
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  useEffect(() => { setQuantity(1); }, [product?.id]);
  return <Dialog open={Boolean(product)} onClose={onClose} title={tr("A closer look at fresh", "از نزدیک با تازگی")} wide closeLabel={tr("Close", "بستن")}>
    {product && <div className="product-detail"><div className="detail-image"><Image src={image(product.imageKey)} alt={lang === "fa" ? product.nameFa : product.nameEn} width={650} height={650} sizes="(max-width: 700px) 95vw, 450px" /></div><div className="detail-copy"><span className="detail-fresh-label"><span className="status-dot" />{tr("FRESH & READY FOR YOUR TABLE", "تازه و آماده برای سفره شما")}</span><h3>{lang === "fa" ? product.nameFa : product.nameEn}</h3><p className="detail-weight">{lang === "fa" ? product.weightFa : product.weight} · {tr("Freshly prepared", "آماده‌سازی تازه")}</p><p className="detail-description">{lang === "fa" ? product.descriptionFa : product.descriptionEn}</p><div className="product-origin"><MapPin size={18} /><span>{lang === "fa" ? product.originFa : product.originEn}</span></div><div className="product-storage"><Snowflake size={18} /><span>{tr("Keep refrigerated at 0–4°C. Follow the use-by date on your pack.", "در دمای ۰ تا ۴ درجه نگهداری کنید و تاریخ مصرف روی بسته را رعایت کنید.")}</span></div><div className="detail-price"><strong>{money(product.price, lang)}</strong>{product.oldPrice && <del>{money(product.oldPrice, lang)}</del>}<span> / {tr("pack", "بسته")}</span></div><div className="detail-add-row"><div className="quantity-picker large"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity === 1} aria-label={tr("Decrease quantity", "کاهش تعداد")}><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity(Math.min(20, quantity + 1))} disabled={quantity === 20} aria-label={tr("Increase quantity", "افزایش تعداد")}><Plus size={16} /></button></div><button className="primary-button" onClick={() => { onAdd(product.id, quantity); onClose(); }}>{tr("Add to my bag", "افزودن به سبد")}<Plus size={18} /></button></div><p className="secure-note"><ShieldCheck size={14} />{tr("Not quite right? Contact us and we'll make it right.", "از کیفیت راضی نیستید؟ با ما تماس بگیرید تا پیگیری کنیم.")}</p></div></div>}
  </Dialog>;
}

type TrackedOrder = OrderConfirmation & { items: OrderItem[]; area: string };
export function TrackingDialog({ open, onClose, lang, initialReference, initialPhone }: CommonProps & { initialReference: string; initialPhone: string }) {
  const [reference, setReference] = useState(initialReference);
  const [phone, setPhone] = useState(initialPhone);
  const [result, setResult] = useState<TrackedOrder | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  useEffect(() => { if (open) { setReference(initialReference); setPhone(initialPhone); setResult(null); setError(""); } }, [open, initialReference, initialPhone]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError(""); setResult(null);
    try {
      const response = await fetch("/api/orders/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reference, phone }) });
      const data = await response.json();
      if (!response.ok) throw new Error(lang === "fa" && data.errorFa ? data.errorFa : data.error);
      setResult(data);
    } catch (err) { setError(err instanceof Error ? err.message : tr("Please try again.", "لطفاً دوباره تلاش کنید.")); }
    finally { setPending(false); }
  }
  return <Dialog open={open} onClose={onClose} title={tr("Follow your fresh", "تازگی را پیگیری کنید")} closeLabel={tr("Close", "بستن")}><div className="dialog-body"><div className="dialog-illustration"><PackageCheck size={38} strokeWidth={1.3} /></div><p className="dialog-description">{tr("Your next good meal is worth looking forward to. Enter your order details below.", "منتظر یک وعده خوشمزه باشید. اطلاعات سفارش خود را وارد کنید.")}</p><form onSubmit={submit}><div className="form-grid"><label className="field full-field">{tr("Order reference", "کد سفارش")}<input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="TZ-10001" required dir="ltr" maxLength={15} /></label><label className="field full-field">{tr("Mobile number used at checkout", "شماره موبایل ثبت‌شده در سفارش")}<input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+971 50 123 4567" type="tel" required dir="ltr" maxLength={22} /></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button full-width" disabled={pending}>{pending ? <LoaderCircle size={18} className="spin" /> : <Truck size={18} />}{tr("Find my order", "پیدا کردن سفارش")}</button></form>{result && <div className="tracking-result" role="status"><div className="tracking-status"><CircleCheck size={22} /><div><strong>{tr("Order confirmed", "سفارش تأیید شده")}</strong><span dir="ltr">{result.reference}</span></div><span className="small-pill">{tr("Freshly preparing", "در حال آماده‌سازی")}</span></div><div className="tracking-timeline"><span className="active"><Check size={13} /></span><i /><span><Leaf size={13} /></span><i /><span><Truck size={13} /></span></div><div className="timeline-labels"><span>{tr("Confirmed", "تأیید شده")}</span><span>{tr("Preparing", "آماده‌سازی")}</span><span>{tr("On the way", "در مسیر")}</span></div><p><strong>{tr("Scheduled delivery", "زمان تحویل")}</strong><br />{new Date(`${result.deliveryDate}T12:00:00`).toLocaleDateString(lang === "fa" ? "fa-IR" : "en-GB", { weekday: "long", month: "short", day: "numeric" })} · <bdi>{result.deliverySlot}</bdi><br />{lang === "fa" ? deliveryAreasFa[result.area] : result.area}</p><div className="tracking-items">{result.items.map((item) => <div key={item.productId}><span>{item.quantity} × {lang === "fa" ? item.nameFa : item.nameEn}</span><strong>{money(item.price * item.quantity, lang)}</strong></div>)}</div><div className="summary-row total-row"><strong>{tr("Due on delivery", "قابل پرداخت هنگام تحویل")}</strong><strong>{money(result.total, lang)}</strong></div></div>}</div></Dialog>;
}

export function ContactDialog({ open, onClose, lang }: CommonProps) {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  useEffect(() => { if (open) { setSent(false); setError(""); } }, [open]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
      if (!response.ok) throw new Error();
      setSent(true);
    } catch { setError(tr("Your message couldn't be saved. Check your details and try again.", "پیام ثبت نشد. اطلاعات را بررسی کنید و دوباره تلاش کنید.")); }
    finally { setPending(false); }
  }
  return <Dialog open={open} onClose={onClose} title={tr("We're here for the good stuff", "کنار شما هستیم")} closeLabel={tr("Close", "بستن")}><div className="dialog-body">{sent ? <div className="contact-success" role="status"><div className="success-seal"><CheckCheck size={39} /></div><h3>{tr("Message received. Thank you!", "پیام شما دریافت شد. سپاسگزاریم!")}</h3><p>{tr("Your message has been securely saved. Our market team can follow up using the email you provided.", "پیام شما با اطمینان ثبت شد. تیم ما از طریق ایمیلی که وارد کردید پیگیری می‌کند.")}</p><button className="primary-button full-width" onClick={onClose}>{tr("Back to the market", "بازگشت به فروشگاه")}</button></div> : <><p className="dialog-description">{tr("A question, a suggestion, or something not quite right? Tell us. Your good experience matters.", "سؤال، پیشنهاد یا مشکلی دارید؟ به ما بگویید. تجربه خوب شما برای ما مهم است.")}</p><form onSubmit={submit}><div className="form-grid"><label className="field full-field">{tr("Your name", "نام شما")}<input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label><label className="field full-field">{tr("Email address", "ایمیل")}<input name="email" type="email" required maxLength={254} autoComplete="email" dir="ltr" /></label><label className="field full-field">{tr("How can we help?", "چطور می‌توانیم کمک کنیم؟")}<textarea name="message" required minLength={10} maxLength={2000} rows={4} placeholder={tr("Please include your order reference, if you have one.", "اگر سفارشی دارید، کد سفارش را هم بنویسید.")} /></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button full-width" disabled={pending}>{pending ? <LoaderCircle size={18} className="spin" /> : <ArrowRight size={18} />}{tr("Send my message", "ارسال پیام")}</button><p className="secure-note"><ShieldCheck size={14} />{tr("Your message and contact details stay private.", "پیام و اطلاعات تماس شما محرمانه می‌ماند.")}</p></form></>}</div></Dialog>;
}

export function PrivacyDialog({ open, onClose, lang }: CommonProps) {
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  return <Dialog open={open} onClose={onClose} title={tr("Your privacy, with care", "حریم خصوصی شما، با احترام")} closeLabel={tr("Close", "بستن")}><div className="dialog-body privacy-copy"><ShieldCheck size={37} strokeWidth={1.4} /><h3>{tr("Only what we need. Nothing more.", "فقط آنچه نیاز است، نه بیشتر.")}</h3><p>{tr("We save your name, UAE mobile number, delivery address, and order details to prepare and fulfill your order. No card information is collected: all orders are paid on delivery.", "نام، شماره موبایل امارات، نشانی و جزئیات سفارش برای آماده‌سازی و تحویل ذخیره می‌شود. هیچ اطلاعات کارتی دریافت نمی‌کنیم؛ پرداخت هنگام تحویل است.")}</p><h4>{tr("On your device", "روی دستگاه شما")}</h4><p>{tr("Your language, basket, favorites, and delivery preferences are stored in your browser so they are ready when you return. You can clear them through your browser settings.", "زبان، سبد خرید، علاقه‌مندی‌ها و زمان تحویل در مرورگر شما ذخیره می‌شود. می‌توانید آن‌ها را از تنظیمات مرورگر پاک کنید.")}</p><h4>{tr("If you choose to subscribe", "اگر عضو خبرنامه شوید")}</h4><p>{tr("Your email is saved only when you submit the newsletter form. We don't sell your personal data. Use our contact form to request removal of your subscription or personal information.", "ایمیل فقط با ارسال فرم خبرنامه ذخیره می‌شود. اطلاعات شخصی شما را نمی‌فروشیم. برای حذف عضویت یا اطلاعات خود از فرم تماس استفاده کنید.")}</p></div></Dialog>;
}
