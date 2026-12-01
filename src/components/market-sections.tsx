"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Beef, BookOpen, ChefHat, CircleCheck, Clock3, Drumstick, Fish, Info, Leaf, PackageCheck, Plus, Refrigerator, ShieldCheck, ShoppingBag, Snowflake, Sparkles, Thermometer, UsersRound, UtensilsCrossed } from "lucide-react";
import { FREE_DELIVERY, money, type Category, type Language, type Product } from "@/lib/catalog";
import { careGuides, freshPlans, recipes, type LocalizedCopy, type Recipe } from "@/lib/editorial";
import { image } from "@/lib/images";
import type { CartEntry } from "@/lib/types";
import Dialog from "./dialog";

type CatalogProps = { lang: Language; products: Product[] };
const foodSafetyUrl = "https://www.fda.gov/food/buy-store-serve-safe-food/safe-food-handling";

export function CategoryDiscovery({ lang, products, onShop }: CatalogProps & { onShop: (category: Category) => void }) {
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  const categories = [
    { id: "fish" as const, title: tr("From the sea", "از دریا"), subtitle: tr("Fish & seafood", "ماهی و میگو"), description: tr("A little ocean goodness for your table.", "کمی از خوبی‌های دریا برای سفره شما."), imageKey: "salmon" as const, icon: Fish },
    { id: "chicken" as const, title: tr("From the farm", "از مزرعه"), subtitle: tr("Fresh chicken", "مرغ تازه"), description: tr("Your everyday favorite, beautifully fresh.", "انتخاب هر روز شما، به‌زیبایی تازه."), imageKey: "chicken" as const, icon: Drumstick },
    { id: "meat" as const, title: tr("From the butcher", "از قصابی"), subtitle: tr("Quality meat", "گوشت باکیفیت"), description: tr("Thoughtful cuts for meals worth sharing.", "برش‌های بادقت برای وعده‌های دورهمی."), imageKey: "steak" as const, icon: Beef },
  ];

  return <section className="container category-discovery market-extra-section" id="categories" aria-labelledby="category-discovery-title">
    <div className="market-section-heading">
      <div><p className="eyebrow">{tr("THREE WAYS TO EAT WELL", "سه راه برای خوب غذا خوردن")}</p><h2 id="category-discovery-title">{tr("What's cooking today?", "امروز چی می‌پزیم؟")}</h2></div>
      <p>{tr("Everyday favorites or something a little special. Find your kind of fresh.", "غذای همیشگی یا یک انتخاب ویژه؛ تازگی دلخواهتان را پیدا کنید.")}</p>
    </div>
    <div className="category-discovery-grid">{categories.map(({ id, title, subtitle, description, imageKey, icon: Icon }) => {
      const available = products.filter((product) => product.category === id && product.inStock);
      const lowestPrice = available.length ? Math.min(...available.map((product) => product.price)) : 0;
      return <button type="button" className={`category-discovery-card category-discovery-${id}`} key={id} onClick={() => onShop(id)} disabled={!available.length} aria-label={tr(`Browse ${subtitle.toLowerCase()}`, `دیدن ${subtitle}`)}>
        <Image src={image(imageKey)} alt="" fill sizes="(max-width: 700px) 92vw, 32vw" />
        <span className="category-card-shade" />
        <span className="category-card-icon"><Icon size={23} strokeWidth={1.4} /></span>
        <span className="category-card-price">{available.length ? `${tr("From", "از")} ${money(lowestPrice, lang)}` : tr("Coming soon", "به‌زودی")}</span>
        <span className="category-card-copy"><span className="category-card-kicker">{title}</span><span className="category-card-name">{subtitle}</span><span className="category-card-description">{description}</span><span className="category-card-count">{new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en").format(available.length)} {tr("fresh picks to explore", "انتخاب تازه برای شما")}</span></span>
        <span className="category-card-arrow"><ArrowUpRight size={22} strokeWidth={1.5} /></span>
      </button>;
    })}</div>
  </section>;
}

export function WeeklyPlanner({ lang, products, onAddItems }: CatalogProps & { onAddItems: (items: CartEntry[]) => void }) {
  const [selected, setSelected] = useState(0);
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  const plan = freshPlans[selected];
  const picks = plan.productIds.map((id) => products.find((product) => product.id === id)).filter((product): product is Product => Boolean(product?.inStock));
  const available = picks.length === plan.productIds.length;
  const total = picks.reduce((sum, product) => sum + product.price, 0);

  return <section className="container weekly-planner market-extra-section" id="meal-plans" aria-labelledby="weekly-planner-title">
    <div className="planner-story"><p className="eyebrow"><Sparkles size={13} />{tr("LESS PLANNING. MORE GOOD FOOD.", "برنامه‌ریزی کمتر، غذای خوب بیشتر.")}</p><h2 id="weekly-planner-title">{tr("A fresh plan.", "یک برنامه تازه.")}<br /><em>{tr("A better week.", "یک هفته بهتر.")}</em></h2><p className="planner-story-description">{tr("Three fresh starting points, one easy shop. Pick a plan, make it yours, and leave the everyday 'what's for dinner?' behind.", "سه شروع تازه با یک خرید آسان. برنامه‌تان را انتخاب و به سلیقه خود کامل کنید؛ بدون دغدغه هر روزِ «شام چی بپزم؟».")}</p><div className="plan-photo-stack" aria-hidden="true">{picks.map((product) => <span key={product.id}><Image src={image(product.imageKey)} alt="" width={175} height={175} /></span>)}<span className="plan-stack-spark">✳</span></div><div className="planner-one-time"><ShieldCheck size={17} /><span>{tr("A one-time shop. No subscription. Just good choices.", "یک خرید ساده؛ بدون اشتراک، فقط انتخاب‌های خوب.")}</span></div></div>
    <div className="plan-builder"><div className="plan-choice-group" role="group" aria-label={tr("Choose your fresh meal plan", "انتخاب برنامه غذایی تازه")}>{freshPlans.map((option, index) => <button type="button" key={option.id} className={index === selected ? "is-selected" : ""} aria-pressed={index === selected} onClick={() => setSelected(index)}>{option.label[lang]}</button>)}</div><div className="plan-selection" aria-live="polite"><h3>{plan.title[lang]}</h3><p>{plan.description[lang]}</p><ul className="plan-product-list">{picks.map((product) => <li key={product.id}><div className="plan-product-photo"><Image src={image(product.imageKey)} alt="" width={64} height={64} /></div><div><strong>{lang === "fa" ? product.nameFa : product.nameEn}</strong><span>{tr("1 pack", "۱ بسته")} · {lang === "fa" ? product.weightFa : product.weight}</span></div><span className="plan-product-price">{money(product.price, lang)}</span></li>)}</ul><div className="plan-total"><div><span>{tr("Product total", "جمع محصولات")}</span><strong>{money(total, lang)}</strong></div><p>{total >= FREE_DELIVERY ? <><TruckIcon />{tr("This plan qualifies for free delivery", "این برنامه شامل ارسال رایگان می‌شود")}</> : <><Leaf size={13} />{tr("Free delivery on baskets of 200 AED+", "ارسال رایگان برای سبدهای بالای ۲۰۰ درهم")}</>}</p></div></div><button className="primary-button full-width plan-add-button" type="button" disabled={!available} onClick={() => onAddItems(picks.map((product) => ({ productId: product.id, quantity: 1 })))}><ShoppingBag size={17} />{available ? tr("Add this plan to my bag", "افزودن این برنامه به سبد") : tr("This plan is temporarily unavailable", "این برنامه موقتاً موجود نیست")}<ArrowRight size={18} /></button><p className="plan-edit-note">{tr("You can change any quantity in your bag. Final delivery fees are shown at checkout.", "تعداد هر محصول را می‌توانید در سبد تغییر دهید. هزینه نهایی ارسال هنگام ثبت سفارش نمایش داده می‌شود.")}</p></div>
  </section>;
}

function TruckIcon() {
  return <PackageCheck size={13} />;
}

export function FreshnessCare({ lang, onContact }: { lang: Language; onContact: () => void }) {
  const [selected, setSelected] = useState(0);
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  const guide = careGuides[selected];
  const icons = [PackageCheck, Refrigerator, UtensilsCrossed];

  return <section className="container freshness-care market-extra-section" id="freshness-care" aria-labelledby="freshness-care-title"><div className="market-section-heading"><div><p className="eyebrow">{tr("A LITTLE KNOW-HOW GOES A LONG WAY", "کمی آگاهی، یک دنیا تفاوت")}</p><h2 id="freshness-care-title">{tr("Fresh arrives. Keep it that way.", "تازه تحویل بگیرید، تازه نگه دارید.")}</h2></div><p>{tr("Good care doesn't end at your door. A few small habits keep your kitchen a happier place.", "مراقبت خوب پشت درِ خانه تمام نمی‌شود؛ چند عادت ساده، آشپزخانه را دلپذیرتر می‌کند.")}</p></div><div className="care-layout"><div className="care-temperature-card"><span className="care-temperature-icon"><Thermometer size={32} strokeWidth={1.3} /></span><span className="care-small-label">{tr("YOUR FRIDGE'S HAPPY PLACE", "دمای مناسب یخچال شما")}</span><strong className="care-temperature-number" dir="ltr">0–4<span>°C</span></strong><p>{tr("A little cooler. A lot more care.", "کمی خنک‌تر، خیلی مطمئن‌تر.")}</p><div className="care-temperature-bottom"><Snowflake size={17} /><span>{tr("Use a fridge thermometer and follow your pack's use-by label.", "از دماسنج یخچال استفاده کنید و تاریخ مصرف روی بسته را رعایت کنید.")}</span></div><span className="care-decorative-flower" aria-hidden="true">✳</span></div><div className="care-guide"><div className="care-choice-group" role="group" aria-label={tr("Fresh food care stages", "مراحل نگهداری غذای تازه")}>{careGuides.map((item, index) => { const Icon = icons[index]; return <button type="button" key={item.id} className={selected === index ? "is-selected" : ""} aria-pressed={selected === index} aria-controls="care-guide-content" onClick={() => setSelected(index)}><Icon size={16} strokeWidth={1.6} />{item.label[lang]}</button>; })}</div><div className="care-guide-content" id="care-guide-content" aria-live="polite"><h3>{guide.title[lang]}</h3><ul>{guide.tips.map((tip, index) => <li key={`${guide.id}-${index}`}><CircleCheck size={18} strokeWidth={1.4} /><p>{tip[lang]}</p></li>)}</ul></div><div className="care-guide-footer"><button type="button" className="text-button" onClick={onContact}>{tr("Need a little help?", "کمی راهنمایی می‌خواهید؟")}<ArrowUpRight size={16} /></button><a href={foodSafetyUrl} target="_blank" rel="noopener noreferrer" aria-label={tr("Read FDA food-safety basics (opens in a new tab)", "راهنمای ایمنی غذای FDA؛ باز شدن در زبانه جدید")}><BookOpen size={13} />{tr("Food-safety basics · FDA", "اصول ایمنی غذا · FDA")}<ArrowUpRight size={12} /></a></div></div></div></section>;
}

export function RecipeIdeas({ lang, products, onAddProduct }: CatalogProps & { onAddProduct: (id: string) => void }) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const tr = (en: string, fa: string) => lang === "fa" ? fa : en;
  const local = (copy: LocalizedCopy) => copy[lang];
  const number = (value: number) => new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en").format(value);
  const product = selectedRecipe ? products.find((item) => item.id === selectedRecipe.productId) : null;

  return <>
    <section className="container recipe-ideas market-extra-section" id="recipes" aria-labelledby="recipe-ideas-title"><div className="market-section-heading"><div><p className="eyebrow">{tr("FROM OUR LITTLE RECIPE BOOK", "از دفترچه کوچک آشپزی ما")}</p><h2 id="recipe-ideas-title">{tr("Fresh ideas. Lovely meals.", "ایده‌های تازه، وعده‌های خوشمزه.")}</h2></div><p>{tr("A handful of good ingredients. A little inspiration. Something delicious to look forward to.", "چند ماده اولیه خوب، کمی الهام و یک غذای خوشمزه که منتظرش باشید.")}</p></div><div className="recipe-ideas-grid">{recipes.map((recipe) => <article className="recipe-idea-card" key={recipe.id}><div className="recipe-idea-photo"><button type="button" onClick={() => setSelectedRecipe(recipe)} aria-label={tr(`Read the ${recipe.title.en.toLowerCase()} recipe`, `خواندن دستور ${recipe.title.fa}`)}><Image src={image(recipe.imageKey)} alt={local(recipe.title)} fill sizes="(max-width: 700px) 92vw, 32vw" /></button><span className="recipe-time-badge"><Clock3 size={13} />{number(recipe.minutes)} {tr("MIN", "دقیقه")}</span></div><div className="recipe-idea-copy"><p className="recipe-card-kicker">{tr("SIMPLE FOOD. GOOD MOOD.", "غذای ساده، حال خوب.")}</p><h3><button type="button" onClick={() => setSelectedRecipe(recipe)}>{local(recipe.title)}</button></h3><p className="recipe-card-description">{local(recipe.description)}</p><div className="recipe-card-bottom"><button type="button" onClick={() => setSelectedRecipe(recipe)}>{tr("Get the recipe", "دیدن دستور پخت")}<ArrowUpRight size={16} /></button><span><UsersRound size={13} />{tr(`Serves ${number(recipe.servings)}`, `برای ${number(recipe.servings)} نفر`)}</span></div></div></article>)}</div><p className="recipe-ideas-footnote"><ChefHat size={15} />{tr("Make it yours. Cooking times are a guide; always check the safe internal temperature.", "به سلیقه خودتان بپزید. زمان پخت تقریبی است؛ همیشه دمای ایمن داخلی را بررسی کنید.")}</p></section>

    <Dialog open={Boolean(selectedRecipe)} onClose={() => setSelectedRecipe(null)} title={tr("A little kitchen inspiration", "کمی الهام برای آشپزخانه")} wide closeLabel={tr("Close recipe", "بستن دستور پخت")}>
      {selectedRecipe && <div className="recipe-dialog-content"><div className="recipe-dialog-intro"><div className="recipe-dialog-photo"><Image src={image(selectedRecipe.imageKey)} alt={local(selectedRecipe.title)} width={700} height={500} sizes="(max-width: 700px) 92vw, 450px" /></div><div className="recipe-dialog-summary"><p className="eyebrow"><Leaf size={12} />{tr("FRESH FROM THE TAZEH KITCHEN", "تازه از آشپزخانه تازه")}</p><h3>{local(selectedRecipe.title)}</h3><div className="recipe-dialog-facts"><span><Clock3 size={14} />{number(selectedRecipe.minutes)} {tr("min", "دقیقه")}</span><span><UsersRound size={14} />{tr(`Serves ${number(selectedRecipe.servings)}`, `برای ${number(selectedRecipe.servings)} نفر`)}</span><span><ChefHat size={14} />{tr("Home cooking", "آشپزی خانگی")}</span></div><p className="recipe-dialog-description">{local(selectedRecipe.description)}</p>{product?.inStock ? <div className="recipe-product-cta"><span>{tr("START WITH A LITTLE FRESH", "با کمی تازگی شروع کنید")}</span><strong>{lang === "fa" ? product.nameFa : product.nameEn} · {lang === "fa" ? product.weightFa : product.weight}</strong><button type="button" className="primary-button full-width" aria-label={tr(`Add ${product.nameEn} from this recipe`, `افزودن ${product.nameFa} از این دستور`)} onClick={() => { onAddProduct(product.id); setSelectedRecipe(null); }}><PlusIcon />{tr("Add fresh ingredient", "افزودن محصول تازه")}<span>{money(product.price, lang)}</span></button><p>{tr("Includes this pack only. Pantry ingredients are not included.", "فقط همین بسته اضافه می‌شود؛ سایر مواد اولیه شامل آن نیست.")}</p></div> : <p className="recipe-unavailable">{tr("The fresh ingredient is currently unavailable. You can still enjoy the recipe.", "این محصول تازه فعلاً موجود نیست؛ همچنان می‌توانید از دستور پخت استفاده کنید.")}</p>}</div></div><div className="recipe-dialog-instructions"><section className="recipe-ingredients" aria-labelledby="recipe-ingredients-title"><h4 id="recipe-ingredients-title"><ShoppingBag size={18} />{tr("Your ingredient checklist", "فهرست مواد اولیه")}</h4><p>{tr("For 2 people. Tick things off as you prepare.", "برای ۲ نفر؛ هنگام آماده‌سازی تیک بزنید.")}</p><ul>{selectedRecipe.ingredients.map((ingredient, index) => <li key={`${selectedRecipe.id}-${index}`}><label><input type="checkbox" /><span>{local(ingredient)}</span></label></li>)}</ul><div className="recipe-allergen-note"><Info size={15} /><span>{local(selectedRecipe.allergen)}</span></div></section><section className="recipe-method" aria-labelledby="recipe-method-title"><h4 id="recipe-method-title"><UtensilsCrossed size={18} />{tr("Let's make something good", "با هم یک غذای خوب بپزیم")}</h4><ol>{selectedRecipe.steps.map((step, index) => <li key={`${selectedRecipe.id}-step-${index}`}><span aria-hidden="true">{number(index + 1)}</span><p>{local(step)}</p></li>)}</ol></section></div><p className="recipe-temperature-note"><Thermometer size={16} />{tr("Use a food thermometer. Color and cooking times alone don't confirm that food is safely cooked.", "از دماسنج غذایی استفاده کنید؛ رنگ و زمان پخت به‌تنهایی ایمنی غذا را تأیید نمی‌کنند.")}</p></div>}
    </Dialog>
  </>;
}

function PlusIcon() {
  return <Plus size={15} />;
}
