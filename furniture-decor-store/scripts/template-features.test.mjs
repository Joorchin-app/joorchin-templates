import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  formatJalaliDate,
  formatPersianNumber,
  formatToman,
  hasPersianText,
  normalizePersianSearch,
  toLatinDigits,
  toPersianDigits,
} from "../src/lib/persian-format.js";

const read = (path) => readFileSync(resolve(path), "utf8");

test("storefront numbers and money are Persian and display-only", () => {
  assert.equal(toPersianDigits("FORM 2026 — 09123456789"), "FORM ۲۰۲۶ — ۰۹۱۲۳۴۵۶۷۸۹");
  assert.equal(toLatinDigits("۰۹۱۲۳۴۵۶۷۸۹"), "09123456789");
  assert.equal(formatPersianNumber(12450), "۱۲٬۴۵۰");
  assert.equal(formatToman(1250000, "IRR"), "۱۲۵٬۰۰۰ تومان");
  assert.equal(formatToman(125000, "IRT"), "۱۲۵٬۰۰۰ تومان");
  assert.match(formatToman(100, "USD"), /واحد پول/);
});

test("Jalali formatting and Persian search normalization are deterministic", () => {
  assert.match(formatJalaliDate("2026-01-01T12:00:00Z"), /۱۴۰۴/);
  assert.equal(normalizePersianSearch("   كِتاب يي  "), "کتاب یی");
  assert.equal(hasPersianText("میز چوبی"), true);
  assert.equal(hasPersianText("Dining table"), false);
});

test("visible storefront routes and interaction copy remain Persian and native", () => {
  const files = [
    "src/components/Layout.jsx",
    "src/pages/Home.jsx",
    "src/pages/Search.jsx",
    "src/pages/Categories.jsx",
    "src/pages/Collections.jsx",
    "src/pages/About.jsx",
    "src/pages/Contact.jsx",
    "src/pages/Information.jsx",
    "src/pages/Privacy.jsx",
    "src/pages/Terms.jsx",
  ];
  for (const file of files) {
    const source = read(file);
    assert.match(source, /[\u0600-\u06ff]/u, `${file} needs Persian customer-facing copy`);
    assert.doesNotMatch(source, /change language|switch language|demo bag|sample USD/i, `${file} must not expose the old bilingual demo storefront`);
  }
  const layout = read("src/components/Layout.jsx");
  for (const route of ["/categories", "/collections", "/about", "/contact", "/information", "/privacy", "/terms", "/search"]) {
    assert.ok(layout.includes(route), `The storefront shell should link to ${route}`);
  }
  assert.match(layout, /SHOP_ROUTES\.cart/);
  assert.match(layout, /AUTH_LOGIN_PATH/);
});

test("commerce pages use the live plugin and do not seed a local product catalog", () => {
  const home = read("src/pages/Home.jsx");
  const search = read("src/pages/Search.jsx");
  const productCard = read("src/components/store/ProductCard.jsx");
  const plugins = JSON.parse(read("joorchin/plugins.json")).plugins;
  assert.match(home, /listProducts\(/);
  assert.match(home, /listCategories\(/);
  assert.match(home, /listCollections\(/);
  assert.match(search, /searchProducts\(/);
  assert.match(productCard, /addToCart\(/);
  assert.doesNotMatch(productCard, /localStorage|demo|fake|mock/i);
  for (const plugin of ["auth", "contact-info", "ecommerce", "forms", "newsletter"]) assert.ok(plugins.includes(plugin));
});
