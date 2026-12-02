/**
 * tazeh market — editorial sections.
 *
 * Pure presentational sections ported from the source app's storefront: hero,
 * benefits, category discovery, weekly planner, promise, delivery banner,
 * freshness care, recipe ideas, FAQ, newsletter and footer. All copy is
 * bilingual EN/FA from `editorial.js`; images come from `image(key)`.
 */

import { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { image } from "@/lib/images";
import {
  ArrowRight,
  Truck,
  Star,
  Check,
  Mail,
  Phone,
  Fish,
  Leaf,
  Clock,
} from "@/lib/icons";
import { iconByName } from "@/lib/icon-registry";
import {
  benefits,
  freshPlans,
  careGuides,
  recipes,
  faqs,
  promiseSteps,
} from "@/lib/editorial";

/* -------------------------------------------------------------------------- */
/* Hero                                                                      */
/* -------------------------------------------------------------------------- */
export function Hero({ onShop, onOpenDelivery }) {
  const { L } = useLanguage();
  return (
    <section id="top" className="tazeh-hero">
      <div className="tazeh-container tazeh-hero-inner">
        <div>
          <span className="tazeh-eyebrow">{L("Dubai's fresh counter", "پیشخوان تازه دبی")}</span>
          <h1>{L("Fresh fish, chicken & meat — chilled, same-day.", "ماهی، مرغ و گوشت تازه؛ خنک، همین امروز.")}</h1>
          <p className="tazeh-hero-lead">
            {L(
              "Hand-selected, chilled at 0–4°C, and delivered to your door across Dubai in a two-hour slot you choose.",
              "دست‌چین‌شده، در بازه ۰–۴ درجه سانتی‌گراد خنک‌سازی و در بازه دو ساعته انتخابی شما در سراسر دبی تحویل می‌شود.",
            )}
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button type="button" className="tazeh-btn tazeh-btn-primary" onClick={onShop}>
              {L("Shop now", "همین الآن بخر")} <ArrowRight size={18} />
            </button>
            <button type="button" className="tazeh-btn tazeh-btn-ghost" onClick={onOpenDelivery}>
              <Truck size={18} /> {L("Delivery info", "اطلاعات تحویل")}
            </button>
          </div>
          <div className="tazeh-hero-stats">
            <div className="tazeh-hero-stat">
              <strong>0–4°C</strong>
              <span>{L("Chilled, always", "همیشه خنک")}</span>
            </div>
            <div className="tazeh-hero-stat">
              <strong>Same day</strong>
              <span>{L("Dubai delivery", "تحویل دبی")}</span>
            </div>
            <div className="tazeh-hero-stat">
              <strong>100%</strong>
              <span>{L("Freshness promise", "تضمین تازه‌بود")}</span>
            </div>
          </div>
        </div>
        <img className="tazeh-hero-img" src={image("hero")} alt={L("Fresh fish, chicken and meat selection", "انتخاب ماهی، مرغ و گوشت تازه")} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Benefits                                                                   */
/* -------------------------------------------------------------------------- */
export function Benefits() {
  const { L } = useLanguage();
  return (
    <section className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-benefits">
          {benefits.map((b) => {
            const Icon = iconByName[b.icon] || Leaf;
            return (
              <div className="tazeh-benefit" key={b.titleEn}>
                <span className="tazeh-benefit-icon"><Icon size={24} /></span>
                <h3>{L(b.titleEn, b.titleFa)}</h3>
                <p>{L(b.textEn, b.textFa)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Category discovery                                                         */
/* -------------------------------------------------------------------------- */
export function CategoryDiscovery({ onShop }) {
  const { L } = useLanguage();
  const cats = [
    { id: "fish", labelEn: "Fish & seafood", labelFa: "ماهی و میگو", descEn: "Salmon, prawns & more", descFa: "سالمون، میگو و دیگران", key: "shrimp" },
    { id: "chicken", labelEn: "Farm-fresh chicken", labelFa: "مرغ تازه مزرعه", descEn: "Boneless, skinless", descFa: "بدون استخوان و پوست", key: "chicken" },
    { id: "meat", labelEn: "Premium meat", labelFa: "گوشت ممتاز", descEn: "Grass-fed cuts", descFa: "برش‌های علف‌خوار", key: "steak" },
  ];
  return (
    <section className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-discover-grid">
          {cats.map((c) => (
            <button
              type="button"
              key={c.id}
              className="tazeh-discover-card"
              onClick={() => onShop?.("#shop")}
            >
              <img src={image(c.key)} alt={L(c.labelEn, c.labelFa)} loading="lazy" />
              <span className="tazeh-discover-content">
                <h3>{L(c.labelEn, c.labelFa)}</h3>
                <p>{L(c.descEn, c.descFa)}</p>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Weekly planner                                                             */
/* -------------------------------------------------------------------------- */
export function WeeklyPlanner({ onShop }) {
  const { L } = useLanguage();
  return (
    <section id="plans" className="tazeh-section tazeh-planner">
      <div className="tazeh-container">
        <div className="tazeh-section-head">
          <span className="tazeh-eyebrow">{L("Weekly plans", "برنامه‌های هفتگی")}</span>
          <h2>{L("Plan your week of fresh meals", "برنامه غذایی تازه را برای هفته تنظیم کنید")}</h2>
          <p>{L("Curated protein bundles, delivered on your schedule. Pick a plan, we handle the chill.", "پک‌های پروتئینی دست‌چین، بر اساس برنامه شما. برنامه را انتخاب کنید، خنک‌سازی بر عهده ما.")}</p>
        </div>
        <div className="tazeh-plan-grid">
          {freshPlans.map((plan) => (
            <article className="tazeh-plan" key={plan.id}>
              <div className="tazeh-plan-media">
                <img src={image(plan.imageKey)} alt={L(plan.nameEn, plan.nameFa)} loading="lazy" />
                <span className="tazeh-plan-tag" style={{ background: plan.color }}>
                  {L(plan.colorEn, plan.colorFa || plan.colorEn)}
                </span>
              </div>
              <div className="tazeh-plan-body">
                <div>
                  <h3>{L(plan.nameEn, plan.nameFa)}</h3>
                  <p className="tazeh-plan-sub">{L(plan.subtitleEn, plan.subtitleFa)}</p>
                </div>
                <ul className="tazeh-plan-list">
                  {plan.itemsEn.map((item, i) => (
                    <li key={i}><Check size={14} /> {L(item, plan.itemsFa[i])}</li>
                  ))}
                </ul>
                <div className="tazeh-plan-foot">
                  <span className="tazeh-plan-price">{L(`AED ${plan.price}`, `${plan.priceFa} درهم`)}</span>
                  <button type="button" className="tazeh-btn tazeh-btn-ghost" onClick={() => onShop?.("#shop")} style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
                    {L("Shop", "خرید")}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Promise                                                                    */
/* -------------------------------------------------------------------------- */
export function Promise() {
  const { L } = useLanguage();
  return (
    <section className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-section-head">
          <span className="tazeh-eyebrow">{L("How it works", "چگونگی کار")}</span>
          <h2>{L("Three steps to fresh on your table", "سه مرحله تا تازه بودن روی سفره شما")}</h2>
        </div>
        <div className="tazeh-promise-grid">
          {promiseSteps.map((s) => (
            <div className="tazeh-promise-step" key={s.titleEn}>
              <h3>{L(s.titleEn, s.titleFa)}</h3>
              <p>{L(s.textEn, s.textFa)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Delivery banner                                                            */
/* -------------------------------------------------------------------------- */
export function DeliveryBanner({ onOpenDelivery }) {
  const { L } = useLanguage();
  return (
    <section className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-delivery">
          <div>
            <h2>{L("Same-day delivery, on your slot", "تحویل همین امروز، بر اساس بازه شما")}</h2>
            <p>
              {L(
                "Order by noon and receive your chilled order later today. Choose a two-hour slot that suits you — across all major Dubai neighborhoods.",
                "تا قبل از ظهر سفارش دهید و سفارش خنک خود را همان امروز دریافت کنید. بازه دو ساعته مناسب خود را انتخاب کنید — در تمام محله‌های اصلی دبی.",
              )}
            </p>
          </div>
          <div className="tazeh-delivery-stats">
            <div>
              <strong>AED 15</strong>
              <span>{L("Delivery fee", "هزینه تحویل")}</span>
            </div>
            <div>
              <strong>Free</strong>
              <span>{L("Over AED 200", "بالای ۲۰۰ درهم")}</span>
            </div>
            <button type="button" className="tazeh-btn tazeh-btn-primary" onClick={onOpenDelivery}>
              {L("View areas", "مشاهده مناطق")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Freshness care                                                             */
/* -------------------------------------------------------------------------- */
export function FreshnessCare() {
  const { L } = useLanguage();
  return (
    <section className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-section-head">
          <span className="tazeh-eyebrow">{L("Freshness care", "مراقبت تازه‌بود")}</span>
          <h2>{L("Keep it fresh at 0–4°C", "تازه‌بودن را در ۰–۴ درجه سانتی‌گراد حفظ کنید")}</h2>
        </div>
        <div className="tazeh-care-grid">
          {careGuides.map((g) => {
            const Icon = iconByName[g.icon] || Leaf;
            return (
              <div className="tazeh-care-card" key={g.titleEn}>
                <span className="tazeh-care-icon"><Icon size={22} /></span>
                <h3>{L(g.titleEn, g.titleFa)}</h3>
                <p>{L(g.textEn, g.textFa)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Recipe ideas                                                               */
/* -------------------------------------------------------------------------- */
export function RecipeIdeas() {
  const { L } = useLanguage();
  const [open, setOpen] = useState(null);
  return (
    <section id="recipes" className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-section-head">
          <span className="tazeh-eyebrow">{L("Recipe ideas", "روش‌های پخت")}</span>
          <h2>{L("Cook something fresh tonight", "الان چیزی تازه بپزید")}</h2>
          <p>{L("Three easy recipes built around our freshest cuts.", "سه دستور پخت آسان با برشت‌های تازه‌ترین ما.")}</p>
        </div>
        <div className="tazeh-recipes-grid">
          {recipes.map((r) => {
            const isOpen = open === r.id;
            return (
              <article className="tazeh-recipe" key={r.id}>
                <div className="tazeh-recipe-media">
                  <img src={image(r.imageKey)} alt={L(r.nameEn, r.nameFa)} loading="lazy" />
                </div>
                <div className="tazeh-recipe-body">
                  <h3>{L(r.nameEn, r.nameFa)}</h3>
                  <p className="tazeh-recipe-desc">{L(r.descriptionEn, r.descriptionFa)}</p>
                  <div className="tazeh-recipe-meta">
                    <span><Clock size={13} /> {L(r.timeEn, r.timeFa)}</span>
                    <span><Star size={13} /> {L(r.servesEn, r.servesFa)}</span>
                    <span>{L(r.difficultyEn, r.difficultyFa)}</span>
                  </div>
                  <div className="tazeh-recipe-allergens">
                    {r.allergens.map((a) => (
                      <span className="tazeh-chip" key={a}>{L(a, a)}</span>
                    ))}
                  </div>
                  {isOpen ? (
                    <div className="tazeh-recipe-detail" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                      <div>
                        <strong style={{ fontSize: "0.85rem" }}>{L("Ingredients", "مواد اولیه")}</strong>
                        <ul style={{ margin: "0.4rem 0 0", paddingInlineStart: "1.1rem", fontSize: "0.85rem", color: "var(--color-muted, var(--color-ink))" }}>
                          {r.ingredientsEn.map((ing, i) => (
                            <li key={i}>{L(ing, r.ingredientsFa[i])}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <strong style={{ fontSize: "0.85rem" }}>{L("Steps", " مراحل")}</strong>
                        <ol style={{ margin: "0.4rem 0 0", paddingInlineStart: "1.3rem", fontSize: "0.85rem", color: "var(--color-muted, var(--color-ink))" }}>
                          {r.stepsEn.map((step, i) => (
                            <li key={i} style={{ marginBottom: "0.3rem" }}>{L(step, r.stepsFa[i])}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    className="tazeh-btn tazeh-btn-ghost"
                    style={{ marginTop: "auto", padding: "0.5rem 1rem", fontSize: "0.85rem" }}
                    onClick={() => setOpen(isOpen ? null : r.id)}
                  >
                    {isOpen ? L("Hide recipe", "پنهان کردن روش") : L("View recipe", "مشاهده روش")}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* FAQ                                                                        */
/* -------------------------------------------------------------------------- */
export function Faq() {
  const { L } = useLanguage();
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-section-head">
          <span className="tazeh-eyebrow">{L("Questions", "پرسش‌ها")}</span>
          <h2>{L("Frequently asked", "پرسش‌های رایج")}</h2>
        </div>
        <div className="tazeh-faq">
          {faqs.map((f) => {
            const isOpen = open === f.id;
            return (
              <div className="tazeh-faq-item" key={f.id}>
                <button
                  type="button"
                  className="tazeh-faq-trigger"
                  data-state={isOpen ? "open" : "closed"}
                  onClick={() => setOpen(isOpen ? null : f.id)}
                  aria-expanded={isOpen}
                >
                  {L(f.questionEn, f.questionFa)}
                  <Chevron />
                </button>
                {isOpen ? <div className="tazeh-faq-content">{L(f.answerEn, f.answerFa)}</div> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Chevron() {
  return (
    <svg className="tazeh-chevron" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Newsletter                                                                 */
/* -------------------------------------------------------------------------- */
export function Newsletter({ onDone }) {
  const { L, lang } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [error, setError] = useState("");

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function subscribe(event) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      // Newsletter subscribes via the inquiry-style public entity create.
      const { createEntity } = await import("@/api/joorchin");
      await createEntity("newsletter_subscriber", { email: email.trim(), language: lang });
      setStatus("done");
      setEmail("");
      onDone?.();
    } catch (err) {
      setError(err?.message || L("Subscription failed. Please try again.", "عضویت ناموفق بود. لطفاً دوباره تلاش کنید."));
      setStatus("error");
    }
  }

  return (
    <section className="tazeh-section">
      <div className="tazeh-container">
        <div className="tazeh-newsletter">
          <span className="tazeh-eyebrow" style={{ color: "var(--color-brand-400, #2dd4bf)" }}>{L("Stay fresh", "تازه بمانید")}</span>
          <h2>{L("Join the tazeh list", "به لیست تازِه بپیوندید")}</h2>
          <p>{L("Get weekly fresh picks, recipe ideas and member-only slots. No spam, just fresh.", "هر هفته انتخاب‌های تازه، روش‌های پخت و بازه‌های اختصاصی. هیچ اسپمی نیست، فقط تازه.")}</p>
          {status === "done" ? (
            <p className="tazeh-form-note" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <Check size={18} /> {L("You're on the list!", "شما عضو شده‌اید!")}
            </p>
          ) : (
            <form className="tazeh-newsletter-form" onSubmit={subscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={L("Your email address", "نشانی ایمیل شما")}
                aria-label={L("Email", "ایمیل")}
                maxLength={254}
              />
              <button type="submit" className="tazeh-btn tazeh-btn-primary" disabled={!emailValid || status === "loading"}>
                {status === "loading" ? L("Subscribing…", "در حال عضویت…") : L("Subscribe", "عضویت")}
              </button>
            </form>
          )}
          {status === "error" && error ? <p className="tazeh-form-note" style={{ color: "var(--color-state-error, #dc2626)" }}>{error}</p> : null}
          <p className="tazeh-form-note" style={{ color: "var(--color-muted, var(--color-ink))" }}>{L("By subscribing you agree to receive emails from tazeh.", "با عضویت، موافقت می‌کنید که ایمیل‌های تازِه را دریافت کنید.")}</p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */
export function Footer({ onOpenContact, onOpenPrivacy, onOpenTracking, onOpenDelivery }) {
  const { L } = useLanguage();
  return (
    <footer className="tazeh-footer">
      <div className="tazeh-container">
        <div className="tazeh-footer-grid">
          <div>
            <div className="tazeh-footer-brand">
              <span style={{ display: "inline-grid", placeItems: "center", width: "1.75rem", height: "1.75rem", borderRadius: "0.6rem", background: "var(--color-brand-600, #0f766e)", color: "#fff", verticalAlign: "middle", marginInlineEnd: "0.5rem" }}>
                <Fish size={18} />
              </span>
              tazeh
            </div>
            <p>{L("Fresh fish, chicken and meat, chilled and delivered the same day across Dubai.", "ماهی، مرغ و گوشت تازه، خنک و همین امروز در سراسر دبی تحویل می‌شود.")}</p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="button" className="tazeh-icon-btn" style={{ border: "1px solid color-mix(in srgb, var(--color-surface) 20%, transparent)", color: "var(--color-muted, var(--color-ink))" }} onClick={onOpenTracking} aria-label={L("Track order", "پیگیری سفارش")}>
                <Package />
              </button>
              <button type="button" className="tazeh-icon-btn" style={{ border: "1px solid color-mix(in srgb, var(--color-surface) 20%, transparent)", color: "var(--color-muted, var(--color-ink))" }} onClick={onOpenContact} aria-label={L("Contact", "تماس")}>
                <Phone size={20} />
              </button>
            </div>
          </div>
          <div className="tazeh-footer-col">
            <h4>{L("Shop", "فروشگاه")}</h4>
            <ul>
              <li><a href="#shop" onClick={(e) => { e.preventDefault(); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>{L("Fish & seafood", "ماهی و میگو")}</a></li>
              <li><a href="#shop" onClick={(e) => { e.preventDefault(); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>{L("Chicken", "مرغ")}</a></li>
              <li><a href="#shop" onClick={(e) => { e.preventDefault(); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>{L("Meat", "گوشت")}</a></li>
              <li><a href="#plans" onClick={(e) => { e.preventDefault(); document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" }); }}>{L("Weekly plans", "برنامه‌های هفتگی")}</a></li>
            </ul>
          </div>
          <div className="tazeh-footer-col">
            <h4>{L("Help", "چارچوب")}</h4>
            <ul>
              <li><button type="button" onClick={onOpenDelivery}>{L("Delivery areas", "مناطق تحویل")}</button></li>
              <li><button type="button" onClick={onOpenTracking}>{L("Track order", "پیگیری سفارش")}</button></li>
              <li><button type="button" onClick={onOpenContact}>{L("Contact us", "با ما تماس بگیرید")}</button></li>
              <li><button type="button" onClick={onOpenPrivacy}>{L("Privacy policy", "حریم خصوصی")}</button></li>
            </ul>
          </div>
          <div className="tazeh-footer-col">
            <h4>{L("Contact", "تماس")}</h4>
            <ul>
              <li><button type="button" onClick={onOpenContact}><Mail size={14} style={{ display: "inline", verticalAlign: "middle", marginInlineEnd: "0.4rem" }} />{L("Send a message", "ارسال پیام")}</button></li>
              <li><button type="button" onClick={onOpenTracking}><Phone size={14} style={{ display: "inline", verticalAlign: "middle", marginInlineEnd: "0.4rem" }} />{L("Track an order", "پیگیری سفارش")}</button></li>
            </ul>
          </div>
        </div>
        <div className="tazeh-footer-bottom">
          <span>© {new Date().getFullYear()} tazeh market. {L("All rights reserved.", "همه حقوق محفوظ است.")}</span>
          <span>{L("Fresh from Dubai, chilled for you.", "تازه از دبی، خنک برای شما.")}</span>
        </div>
      </div>
    </footer>
  );
}

function Package() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16.5 9.4 7.5 4.2" />
      <path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </svg>
  );
}
