"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Banknote, Check, CheckCheck, Leaf, LoaderCircle, MapPin, Minus, Plus, ShieldCheck, ShoppingBag, Snowflake, Trash2, Truck } from "lucide-react";
import Dialog from "./dialog";
import { deliveryAreas, deliveryAreasFa, deliveryDates, deliverySlots, money, FREE_DELIVERY, DELIVERY_FEE, type Language, type Product } from "@/lib/catalog";
import { image } from "@/lib/images";
import type { CartEntry, DeliverySelection, OrderConfirmation } from "@/lib/types";

type Props = { open: boolean; onClose: () => void; lang: Language; products: Product[]; cart: CartEntry[]; onQuantity: (id: string, quantity: number) => void; delivery: DeliverySelection; onDelivery: (delivery: DeliverySelection) => void; onOrdered: () => void; onTrack: (reference: string, phone: string) => void };

export default function CartDrawer({ open, onClose, lang, products, cart, onQuantity, delivery, onDelivery, onOrdered, onTrack }: Props) {
  const [step, setStep] = useState<"bag" | "checkout" | "success">("bag");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<OrderConfirmation | null>(null);
  const [phone, setPhone] = useState("");
  const requestKey = useRef("");
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  const entries = cart.flatMap((entry) => { const product = products.find((p) => p.id === entry.productId); return product ? [{ ...entry, product }] : []; });
  const count = entries.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const fee = subtotal >= FREE_DELIVERY || subtotal === 0 ? 0 : DELIVERY_FEE;
  const dates = deliveryDates();
  function close() { onClose(); setTimeout(() => { if (step === "success") { setStep("bag"); setOrder(null); } }, 250); }
  function startCheckout() { setError(""); requestKey.current = crypto.randomUUID(); setStep("checkout"); }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true); setError("");
    const data = new FormData(event.currentTarget);
    const mobile = String(data.get("phone"));
    try {
      const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: data.get("name"), phone: mobile, address: data.get("address"), area: delivery.area, deliveryDate: delivery.date, deliverySlot: delivery.slot, items: cart, language: lang, requestKey: requestKey.current }) });
      const result = await response.json();
      if (!response.ok) throw new Error(lang === "fa" && result.errorFa ? result.errorFa : result.error);
      setOrder(result); setPhone(mobile); setStep("success"); onOrdered();
    } catch (err) { setError(err instanceof Error ? err.message : tr("We couldn't place your order. Please try again.", "ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید.")); }
    finally { setPending(false); }
  }
  return <Dialog open={open} onClose={close} drawer title={step === "checkout" ? tr("Freshness, on its way", "تازگی در راه شماست") : step === "success" ? tr("A little goodness is coming", "یک دنیا تازگی در راه است") : `${tr("Your fresh bag", "سبد تازه شما")} (${count})`} closeLabel={tr("Close bag", "بستن سبد")}>
    {step === "success" && order ? <div className="order-success">
      <div className="success-seal"><CheckCheck size={44} strokeWidth={1.5} /></div>
      <p className="eyebrow">{tr("THANK YOU FOR CHOOSING TAZEH", "ممنون که تازه را انتخاب کردید")}</p>
      <h3>{tr("Good food is on the way.", "خوشمزگی در راه است.")}</h3>
      <p>{tr("Your order is confirmed and safely saved. We'll prepare your fresh picks with care.", "سفارش شما با موفقیت ثبت شد. محصولات تازه‌تان را با دقت آماده خواهیم کرد.")}</p>
      <div className="confirmation-card"><span>{tr("Your order reference", "کد پیگیری سفارش")}</span><strong dir="ltr">{order.reference}</strong><div><Truck size={18} /><span>{new Date(`${order.deliveryDate}T12:00:00`).toLocaleDateString(lang === "fa" ? "fa-IR" : "en-GB", { weekday: "short", month: "short", day: "numeric" })} · <bdi>{order.deliverySlot}</bdi></span></div><div><Banknote size={18} /><span>{tr("Pay on delivery", "پرداخت هنگام تحویل")}: {money(order.total, lang)}</span></div></div>
      <button className="primary-button full-width" onClick={() => { onTrack(order.reference, phone); close(); }}>{tr("Track my order", "پیگیری سفارش")}<ArrowRight size={18} /></button>
      <button className="text-button" onClick={close}>{tr("Back to the good stuff", "بازگشت به محصولات تازه")}</button>
    </div> : step === "bag" ? <>
      <div className="drawer-content">
        {entries.length ? <>
          <div className="free-shipping-note"><Truck size={20} /><span>{subtotal >= FREE_DELIVERY ? tr("Lovely! You've unlocked free delivery.", "عالیه! ارسال سفارش شما رایگان شد.") : tr(`You're ${money(FREE_DELIVERY - subtotal, lang)} away from free delivery.`, `فقط ${money(FREE_DELIVERY - subtotal, lang)} تا ارسال رایگان فاصله دارید.`)}</span><div className="shipping-progress"><i style={{ width: `${Math.min(100, subtotal / FREE_DELIVERY * 100)}%` }} /></div></div>
          <div className="cart-items">{entries.map(({ product, quantity }) => <div className="cart-item" key={product.id}>
            <div className="cart-image"><Image src={image(product.imageKey)} alt={lang === "fa" ? product.nameFa : product.nameEn} width={110} height={110} /></div>
            <div className="cart-item-info"><h3>{lang === "fa" ? product.nameFa : product.nameEn}</h3><span className="muted">{lang === "fa" ? product.weightFa : product.weight}</span><div className="cart-item-bottom"><div className="quantity-picker"><button onClick={() => onQuantity(product.id, quantity - 1)} aria-label={tr("Decrease quantity", "کاهش تعداد")}><Minus size={14} /></button><span>{quantity}</span><button disabled={quantity >= 20} onClick={() => onQuantity(product.id, quantity + 1)} aria-label={tr("Increase quantity", "افزایش تعداد")}><Plus size={14} /></button></div><strong>{money(product.price * quantity, lang)}</strong></div></div>
            <button className="remove-item" onClick={() => onQuantity(product.id, 0)} aria-label={tr(`Remove ${product.nameEn}`, `حذف ${product.nameFa}`)}><Trash2 size={16} /></button>
          </div>)}</div>
          <div className="chilled-note"><Snowflake size={20} /><p><strong>{tr("Fresh from start to finish", "از ابتدا تا انتها، تازه")}</strong>{tr("Your picks stay chilled at 0–4°C, all the way to your door.", "محصولات شما تا رسیدن به درِ منزل در دمای ۰ تا ۴ درجه نگهداری می‌شوند.")}</p></div>
        </> : <div className="empty-state"><div className="empty-icon"><ShoppingBag size={39} strokeWidth={1.3} /></div><h3>{tr("Good things belong in here.", "جای تازه‌ها اینجاست.")}</h3><p>{tr("Fill your bag with a little everyday goodness.", "سبدتان را با تازگی و خوشمزگی پُر کنید.")}</p><button className="primary-button" onClick={close}>{tr("Explore the fresh", "دیدن تازه‌ها")}<ArrowRight size={18} /></button></div>}
      </div>
      {entries.length > 0 && <div className="drawer-footer"><div className="summary-row"><span>{tr("Subtotal", "جمع محصولات")}</span><span>{money(subtotal, lang)}</span></div><div className="summary-row"><span>{tr("Chilled delivery", "ارسال با زنجیره سرد")}</span><span>{fee ? money(fee, lang) : <span className="green-text">{tr("On us", "رایگان")}</span>}</span></div><div className="summary-row total-row"><strong>{tr("Total", "مبلغ کل")}</strong><strong>{money(subtotal + fee, lang)}</strong></div><button className="primary-button full-width" onClick={startCheckout}>{tr("Continue to checkout", "ادامه و ثبت سفارش")}<ArrowRight size={19} /></button><p className="secure-note"><ShieldCheck size={14} />{tr("No online payment. Pay when your freshness arrives.", "بدون پرداخت آنلاین؛ هنگام دریافت پرداخت کنید.")}</p></div>}
    </> : <form className="checkout-form" onSubmit={submit}>
      <div className="drawer-content"><button type="button" className="back-link" onClick={() => setStep("bag")}><ArrowLeft size={16} />{tr("Back to your bag", "بازگشت به سبد")}</button><div className="checkout-intro"><MapPin size={21} /><div><h3>{tr("Where should the fresh go?", "تازگی را کجا بیاوریم؟")}</h3><p>{tr("We deliver across Dubai in temperature-controlled packaging.", "تحویل در دبی با بسته‌بندی کنترل دما انجام می‌شود.")}</p></div></div>
        <div className="form-grid"><label className="field full-field">{tr("Full name", "نام و نام خانوادگی")}<input name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder={tr("Your name", "نام شما")} /></label><label className="field full-field">{tr("UAE mobile number", "شماره موبایل امارات")}<input name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 50 123 4567" dir="ltr" maxLength={22} /></label><label className="field full-field">{tr("Delivery area", "منطقه تحویل")}<select required value={delivery.area} onChange={(e) => onDelivery({ ...delivery, area: e.target.value })}><option value="" disabled>{tr("Choose your neighborhood", "محله خود را انتخاب کنید")}</option>{deliveryAreas.map((area) => <option key={area} value={area}>{lang === "fa" ? deliveryAreasFa[area] : area}</option>)}</select></label><label className="field full-field">{tr("Building, apartment & street", "ساختمان، واحد و خیابان")}<textarea name="address" required minLength={8} maxLength={500} autoComplete="street-address" rows={2} placeholder={tr("Building name, apartment number, street…", "نام ساختمان، شماره واحد، خیابان…")} /></label><label className="field">{tr("Delivery day", "روز تحویل")}<select value={dates.includes(delivery.date) ? delivery.date : dates[0]} onChange={(e) => onDelivery({ ...delivery, date: e.target.value })}>{dates.map((date) => <option key={date} value={date}>{new Date(`${date}T12:00:00`).toLocaleDateString(lang === "fa" ? "fa-IR" : "en-GB", { weekday: "short", month: "short", day: "numeric" })}</option>)}</select></label><label className="field">{tr("Time slot", "بازه زمانی")}<select dir="ltr" value={delivery.slot} onChange={(e) => onDelivery({ ...delivery, slot: e.target.value })}>{deliverySlots.map((slot) => <option key={slot}>{slot}</option>)}</select></label></div>
        <div className="payment-option"><Banknote size={25} /><div><strong>{tr("Pay on delivery", "پرداخت هنگام تحویل")}</strong><p>{tr("Pay in cash when your order arrives. No advance payment.", "هنگام دریافت سفارش، نقدی پرداخت کنید. بدون پیش‌پرداخت.")}</p></div><span className="payment-check"><Check size={15} /></span></div>
        <p className="checkout-consent"><Leaf size={14} />{tr("Your details are used only to prepare and deliver this order.", "اطلاعات شما فقط برای آماده‌سازی و تحویل این سفارش استفاده می‌شود.")}</p>
        {error && <p className="form-error" role="alert">{error}</p>}
      </div><div className="drawer-footer"><div className="summary-row"><span>{tr("Products", "محصولات")} ({count})</span><span>{money(subtotal, lang)}</span></div><div className="summary-row"><span>{tr("Delivery", "ارسال")}</span><span>{fee ? money(fee, lang) : tr("Free", "رایگان")}</span></div><div className="summary-row total-row"><strong>{tr("Pay on arrival", "پرداخت هنگام دریافت")}</strong><strong>{money(subtotal + fee, lang)}</strong></div><button type="submit" disabled={pending} className="primary-button full-width">{pending ? <><LoaderCircle size={19} className="spin" />{tr("Saving your order…", "در حال ثبت سفارش…")}</> : <>{tr("Place my fresh order", "ثبت سفارش تازه من")}<ArrowRight size={19} /></>}</button><p className="secure-note"><ShieldCheck size={14} />{tr("Your order is secure. Your food is fresh.", "سفارش شما امن است، غذای شما تازه.")}</p></div>
    </form>}
  </Dialog>;
}
