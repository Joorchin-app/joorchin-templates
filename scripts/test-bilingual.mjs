import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

let server;
let browser;
const native = process.argv.includes("--native");
let baseURL = process.env.STOREFRONT_TEST_URL || "http://127.0.0.1:3000";
const screenshots = `/tmp/morrow-${native ? "native" : "next"}`;
try {
  if (native) {
    const base = process.env.NATIVE_BASE || "/";
    const root = path.resolve("joorchin-native/dist");
    const mime = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".json": "application/json", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json" };
    server = createServer(async (request, response) => {
      try {
        const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
        if (!pathname.startsWith(base)) { response.writeHead(404); response.end(); return; }
        const relative = pathname.slice(base.length);
        const file = path.resolve(root, path.extname(relative) ? relative : "index.html");
        if (!file.startsWith(root + path.sep)) { response.writeHead(403); response.end(); return; }
        const content = await readFile(file);
        response.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
        response.end(content);
      } catch { response.writeHead(404); response.end(); }
    });
    await new Promise(resolve => server.listen(4180, "127.0.0.1", resolve));
    baseURL = `http://127.0.0.1:4180${base.replace(/\/$/, "")}`;
  }
  const url = (route = "/") => baseURL.replace(/\/$/, "") + route;
  browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  async function chooseLanguage(locale) {
    await page.getByRole("button", { name: locale === "fa" ? "تغییر زبان به فارسی" : "Switch to English", exact: true }).first().click();
    await page.waitForFunction(expected => document.documentElement.lang === expected, locale);
  }
  async function checkWidth(label) {
    const dimensions = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, width: window.innerWidth }));
    assert.ok(dimensions.scroll <= dimensions.width + 1, `${label}: overflow ${JSON.stringify(dimensions)}`);
  }
  async function heading(text) { await page.locator("h1").filter({ hasText: text }).waitFor(); }

  await page.goto(url(), { waitUntil: "networkidle" });
  await heading("Find beauty in");
  await page.screenshot({ path: `${screenshots}-en-desktop.png` });
  await chooseLanguage("fa");
  await heading("زیبایی");
  assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
  await page.evaluate(() => document.fonts.ready);
  await checkWidth("Persian desktop home");
  await page.screenshot({ path: `${screenshots}-fa-desktop.png` });
  await page.reload({ waitUntil: "networkidle" });
  await heading("زیبایی");
  assert.equal(await page.locator("html").getAttribute("lang"), "fa", "Language survives reload");

  await page.goto(url("/shop"), { waitUntil: "networkidle" });
  await page.getByRole("searchbox").fill("گلدان");
  await page.waitForTimeout(150);
  assert.equal(await page.locator(".product-card").count(), 4, "Persian search finds all four vases");
  await page.getByRole("searchbox").fill("mug");
  await page.waitForTimeout(100);
  assert.equal(await page.locator(".product-card").count(), 1, "English search also works in Persian");
  assert.match(await page.locator(".product-name").textContent(), /ماگ/);
  await page.getByRole("searchbox").fill("");
  await page.locator(".sort-control select").selectOption("price-low");
  assert.match(await page.locator(".product-name").first().textContent(), /استودیو/);
  await page.locator("#price-select").selectOption("40");
  assert.equal(await page.locator(".product-card").count(), 4, "Price filter is applied");
  await page.locator(".quick-add").first().click();
  await page.getByRole("dialog", { name: "سبد خرید", exact: true }).waitFor();
  assert.equal(await page.locator(".drawer-item").count(), 1);
  await page.getByRole("button", { name: "بستن سبد خرید", exact: true }).click();
  await chooseLanguage("en");
  await page.locator(".cart-trigger").click();
  await page.getByRole("dialog", { name: "Shopping cart", exact: true }).waitFor();
  assert.equal(await page.locator(".drawer-item").count(), 1, "Language change preserves cart");
  assert.match(await page.locator(".drawer-item-name").textContent(), /Studio/);
  await page.getByRole("button", { name: /Remove Studio/ }).click();
  await page.getByText("Your cart is waiting", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Close cart", exact: true }).click();

  await page.goto(url("/product/everyday-mug"), { waitUntil: "networkidle" });
  await heading("The Everyday Mug");
  await chooseLanguage("fa");
  await page.getByRole("button", { name: "خاک رس", exact: true }).click();
  await page.getByRole("button", { name: "بیشتر کردن تعداد", exact: true }).click();
  await page.locator(".gallery-thumbs button").nth(1).click();
  assert.equal(await page.locator(".gallery-thumbs button").nth(1).getAttribute("aria-pressed"), "true");
  await page.locator(".detail-add").click();
  await page.getByRole("dialog", { name: "سبد خرید", exact: true }).waitFor();
  assert.match(await page.locator(".drawer-item-details p").textContent(), /خاک رس/);
  assert.equal((await page.locator(".drawer-item .quantity-control span").textContent()).trim(), "۲");
  await page.locator(".drawer-checkout").click();
  await heading("تسویه‌حساب");
  assert.equal(await page.locator(".button-disabled").isDisabled(), true, "Payment remains disabled");
  assert.match(await page.locator(".checkout-alert").textContent(), /درگاه پرداخت هنوز متصل نیست/);
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator(".checkout-summary-item").count(), 1, "Cart survives full reload");
  assert.match(await page.locator(".checkout-summary-item").textContent(), /ماگ هر روز/);

  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    for (const route of ["/", "/shop", "/product/everyday-mug", "/checkout", "/faq"]) {
      await page.goto(url(route), { waitUntil: "networkidle" });
      await page.locator("main h1").waitFor();
      await checkWidth(`Persian ${width}px ${route}`);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url(), { waitUntil: "networkidle" });
  await page.screenshot({ path: `${screenshots}-fa-mobile.png` });
  await page.locator(".mobile-menu-button").click();
  await page.getByRole("navigation", { name: "منوی موبایل" }).waitFor();
  await page.getByRole("button", { name: "بستن منو", exact: true }).click();
  await page.locator(".footer-newsletter input").fill("not-an-email");
  await page.locator(".footer-newsletter button[type=submit]").click();
  await page.getByRole("status").filter({ hasText: "لطفاً یک نشانی ایمیل معتبر وارد کنید" }).waitFor();
  if (native) {
    await page.locator(".footer-newsletter input").fill("preview@example.com");
    await page.locator(".footer-newsletter button[type=submit]").click();
    await page.getByRole("status").filter({ hasText: "پس از اتصال این سایت به جورچین" }).waitFor();
  }
  await chooseLanguage("en");
  await heading("Find beauty in");
  await checkWidth("English mobile");
  assert.deepEqual(errors, [], "No browser runtime errors");
  console.log(`PASS ${native ? "J-T native" : "Next.js"}: EN/FA, RTL, reload persistence, both-script search, filters, sort, gallery, product options, cart, checkout, mobile 320/390px and newsletter validation.`);
  console.log(`Screenshots: ${screenshots}-{en-desktop,fa-desktop,fa-mobile}.png`);
} finally {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
}
