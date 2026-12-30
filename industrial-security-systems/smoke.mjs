import { JSDOM } from "jsdom";

const html = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"></head><body><div id="app"></div></body></html>`;
const dom = new JSDOM(html, { url: "http://localhost/", pretendToBeVisual: true });
const g = globalThis;

g.window = dom.window;
g.document = dom.window.document;
g.navigator = dom.window.navigator;
for (const k of ["HTMLElement", "Element", "Node", "Event", "CustomEvent", "SVGElement", "Image", "MutationObserver", "DOMParser"]) {
  g[k] = dom.window[k];
}
g.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 16);
g.cancelAnimationFrame = (id) => clearTimeout(id);
g.getComputedStyle = dom.window.getComputedStyle;
g.ResizeObserver = dom.window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
g.IntersectionObserver = dom.window.IntersectionObserver = class {
  constructor(cb) {
    this.cb = cb;
  }
  observe(el) {
    setTimeout(() => this.cb([{ isIntersecting: true, target: el, intersectionRatio: 1 }], this), 0);
  }
  unobserve() {}
  disconnect() {}
};
dom.window.matchMedia = () => ({ matches: false, media: "", addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return false; } });
g.matchMedia = dom.window.matchMedia;
dom.window.scrollTo = () => {};
g.scrollTo = dom.window.scrollTo;
dom.window.HTMLCanvasElement.prototype.getContext = function () {
  const noop = () => {};
  return {
    canvas: this,
    save: noop, restore: noop, beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop, stroke: noop, fill: noop,
    fillRect: noop, clearRect: noop, strokeRect: noop, rect: noop, arc: noop, scale: noop, translate: noop, rotate: noop,
    setTransform: noop, transform: noop, fillText: noop, strokeText: noop, clip: noop, drawImage: noop, putImageData: noop,
    createLinearGradient: () => ({ addColorStop: noop }), createPattern: () => null, measureText: () => ({ width: 12 }),
    getImageData: () => ({ data: [] }), isPointInPath: () => false, setLineDash: noop, getLineDash: () => [], resetTransform: noop, roundRect: noop, ellipse: noop, quadraticCurveTo: noop, bezierCurveTo: noop, createRadialGradient: () => ({ addColorStop: noop }), createImageData: () => ({ data: [] }),
  };
};

const errors = [];
const origError = console.error;
console.error = (...a) => {
  const msg = a.map(String).join(" ");
  if (/not wrapped in act|Warning: Each child|useLayoutEffect does nothing on the server/.test(msg)) return;
  errors.push(msg.slice(0, 180));
};

const { mount } = await import("/tmp/smoke.mjs");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const host = document.createElement("div");
document.body.appendChild(host);
mount(host);
await wait(900);

async function goto(path) {
  dom.window.history.pushState({}, "", path);
  dom.window.dispatchEvent(new dom.window.PopStateEvent("popstate"));
  await wait(600);
  return (host.textContent || "").replace(/\s+/g, " ");
}

const suites = {
  "/": ["نظارت مهندسی", "سیستم‌یاب سریع", "دسته‌بندی تخصصی تجهیزات", "پکیج‌های دوربین مداربسته", "پرفروش‌ترین محصولات", "مراحل اجرای پروژه", "پروژه‌های اجرا شده", "ثبت درخواست مشاوره", "راهنمای خرید و دانستنی"],
  "/products": ["فیلترهای مهندسی", "دوربین بالت تحت شبکه", "مرتب‌سازی", "افزودن به مقایسه", "کاتالوگ"],
  "/packages": ["پکیج اقتصادی منزل", "صرفه‌جویی", "مقایسه روزهای ضبط", "گارانتی", "سوالات"],
  "/solutions": ["ریسک‌های رایج", "ترکیب تجهیزات پیشنهادی", "مقایسه سریع هفت محیط", "افزودن پکیج به سبد"],
  "/technology": ["محاسبه‌گر فضای هارد", "ColorVu", "نمودار راداری", "IP یا آنالوگ", "حجم روزانه"],
  "/process": ["استاندارد فنی ایمن صنعت", "ساختار شفاف قیمت", "خروجی این مرحله", "چهار مرحله"],
  "/blog": ["مجله ایمن", "مقاله ویژه", "خبرنامه فنی", "آموزش نصب"],
  "/blog/garden-guide": ["خلاصه در سه نکته", "مقالات مرتبط", "راهنمای جامع خرید دوربین"],
  "/consultation": ["فرم درخواست مشاوره", "سوالات متداول", "تماس مستقیم با میز فنی", "ثبت درخواست تماس"],
  "/search": ["جستجوهای پرتکرار", "پکیج‌های پیشنهادی", "لیست تجهیزات"],
  "/typo-404": ["این صفحه در دسترس نیست"],
};

for (const [route, keys] of Object.entries(suites)) {
  const text = await goto(route);
  const miss = keys.filter((k) => !text.includes(k));
  console.log(`${route.padEnd(22)} chars=${String(text.length).padStart(5)} ${miss.length ? "MISSING → " + miss.join(" | ") : "ALL OK"}`);
}

// ---- interaction probe: add to cart + open drawer + system finder ----
await goto("/");
const btns = [...host.querySelectorAll("button")].filter((b) => b.textContent.includes("افزودن به سبد خرید"));
console.log("bestseller add-buttons:", btns.length);
btns[0]?.click();
await wait(200);
console.log("toast after add:", host.textContent.includes("به سبد خرید اضافه شد"));
const badge = host.querySelector(".absolute.-top-1\\.5");
console.log("header badge:", badge ? badge.textContent.trim() : "n/a");
[...host.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === "سبد خرید")?.click();
await wait(300);
console.log("drawer open:", /سبد خرید شما/.test(host.textContent), "| line item:", /تومان/.test(host.textContent));

const findBtn = [...host.querySelectorAll("button")].find((b) => b.textContent.includes("جستجوی راهکار"));
findBtn?.click();
await wait(400);
console.log("finder result:", /پیشنهاد مهندسی/.test(host.textContent));

console.log("react console errors:", errors.length);
errors.slice(0, 8).forEach((e) => console.log("  -", e));
process.exit(0);
