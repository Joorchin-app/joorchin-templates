import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import {
  bagCount,
  bagTotal,
  money,
  normalise,
  number,
  relatedProducts,
  searchProducts,
  sortProducts,
  text,
  validateBag,
  words,
} from "../src/site/shared.js";
import {
  availablePaymentMethods,
  canPlaceOrder,
  emptyAddress,
  emptyCheckout,
  emptyCustomer,
  paymentLabel,
  shippingLabel,
} from "../src/site/checkout.js";
import { pageRoutePath } from "../src/lib/page-routes.js";

const config = JSON.parse(
  readFileSync(new URL("../src/site/config.json", import.meta.url)),
);
const assets = JSON.parse(
  readFileSync(new URL("../joorchin/assets.json", import.meta.url)),
);
const read = (path) =>
  readFileSync(resolve(new URL("..", import.meta.url).pathname, path), "utf8");

test("bilingual UI copy is complete and actually localized", () => {
  assert.deepEqual(Object.keys(words.en).sort(), Object.keys(words.fa).sort());
  for (const key of Object.keys(words.en))
    for (const lang of ["en", "fa"]) assert.ok(words[lang][key], `${lang}.${key}`);
  assert.notEqual(text(config.title, "en"), text(config.title, "fa"));
  assert.notEqual(money(3250000, "en"), money(3250000, "fa"));
  assert.match(money(3250000, "fa"), /تومان/);
  assert.notEqual(number(1200, "en"), number(1200, "fa"));
  assert.equal(text({ en: "Only EN" }, "fa"), "Only EN");
});

test("store config is a complete Persian shop catalogue", () => {
  assert.equal(config.slug, "zarrin-sport");
  assert.equal(config.type, "shop");
  for (const key of ["brand", "tagline", "title", "intro", "note"])
    for (const lang of ["en", "fa"]) assert.ok(config[key][lang], `${key}.${lang}`);
  assert.equal(config.categories.length, 6);
  const categoryIds = new Set();
  for (const category of config.categories) {
    assert.ok(!categoryIds.has(category.id), `duplicate category ${category.id}`);
    categoryIds.add(category.id);
    for (const lang of ["en", "fa"]) {
      assert.ok(category.title[lang], `${category.id}.title.${lang}`);
      assert.ok(category.body[lang], `${category.id}.body.${lang}`);
    }
    assert.ok(assets[category.image], `${category.id} image not declared`);
    assert.ok(
      existsSync(
        resolve(new URL("..", import.meta.url).pathname, assets[category.image].file),
      ),
      `${category.id} image file missing`,
    );
  }
  assert.ok(config.products.length >= 12);
  const ids = new Set();
  for (const product of config.products) {
    assert.ok(!ids.has(product.id), `duplicate product ${product.id}`);
    ids.add(product.id);
    assert.ok(categoryIds.has(product.categoryId), `${product.id} category`);
    assert.ok(Number.isFinite(product.price) && product.price > 0, product.id);
    if (product.compareAt) assert.ok(product.compareAt > product.price, product.id);
    for (const lang of ["en", "fa"]) {
      for (const key of ["title", "body", "detail", "category"])
        assert.ok(product[key]?.[lang], `${product.id}.${key}.${lang}`);
      for (const variant of product.variants) assert.ok(variant[lang], product.id);
      for (const spec of product.specs || []) {
        assert.ok(spec.key[lang], product.id);
        assert.ok(spec.value[lang], product.id);
      }
      if (product.badge) assert.ok(product.badge[lang], product.id);
    }
    assert.ok(product.variants.length > 0, `${product.id} variants`);
    assert.ok(assets[product.image], `${product.id} image not declared`);
    assert.ok(
      existsSync(
        resolve(new URL("..", import.meta.url).pathname, assets[product.image].file),
      ),
      `${product.id} image file missing`,
    );
  }
  // Every category sells something — the brief requires sample products per category.
  for (const category of config.categories)
    assert.ok(
      config.products.filter((p) => p.categoryId === category.id).length >= 2,
      `${category.id} products`,
    );
});

test("search and sort work in both languages and respect categories", () => {
  assert.equal(searchProducts(config.products, "کفش دویدن", "all").length, 1);
  assert.equal(searchProducts(config.products, "کفش", "all").length, 2);
  assert.equal(searchProducts(config.products, "hoodie", "all").length, 1);
  assert.equal(searchProducts(config.products, "", "volleyball").length, 2);
  assert.equal(searchProducts(config.products, "جست‌وجوی بی‌نتیجه", "all").length, 0);
  const asc = sortProducts(config.products, "price-asc");
  const desc = sortProducts(config.products, "price-desc");
  assert.ok(asc[0].price <= asc[asc.length - 1].price);
  assert.ok(desc[0].price >= desc[desc.length - 1].price);
  assert.equal(normalise("كيك"), normalise("کیک"));
  assert.equal(normalise("۱۲"), "12");
});

test("sample bag drops stale rows and prices only known products", () => {
  const rows = [
    { id: "aero-run", option: 1, qty: 2 },
    { id: "ghost", option: 0, qty: 1 },
    { id: "club-kit", option: 99, qty: 1 },
    { id: "hex-dumbbell", option: 0, qty: 99 },
  ];
  const valid = validateBag(rows, config.products);
  assert.deepEqual(valid, [{ id: "aero-run", option: 1, qty: 2 }]);
  assert.equal(bagCount(valid), 2);
  assert.equal(bagTotal(valid, config.products), config.products[0].price * 2);
  assert.deepEqual(validateBag("tampered", config.products), []);
});

test("checkout helpers gate submissions and follow server choices", () => {
  const cart = { items: [{ lineId: "l1", qty: 1 }], total: 0 };
  const form = emptyCheckout();
  assert.equal(canPlaceOrder(null, form, "m1", "online"), false);
  assert.equal(canPlaceOrder(cart, form, "", "online"), false);
  assert.equal(canPlaceOrder(cart, form, "m1", ""), false);
  assert.equal(canPlaceOrder(cart, form, "m1", "online"), false);
  const complete = {
    address: { ...emptyAddress(), province: "Tehran", city: "Tehran", line1: "12 Azadi St", postalCode: "1234567890" },
    customer: { ...emptyCustomer(), name: "Sara", phone: "09121234567", email: "sara@example.com" },
  };
  assert.equal(canPlaceOrder(cart, complete, "m1", "online"), true);
  assert.equal(canPlaceOrder(cart, complete, "m1", "online", { x: "bad" }), false);
  assert.equal(paymentLabel("online", "en"), "Online payment");
  assert.equal(paymentLabel("cardtocard", "fa"), "کارت به کارت");
  assert.equal(paymentLabel("unknown", "en"), "unknown");
  assert.deepEqual(availablePaymentMethods({ online: true, cod: false, cardtocard: true }), ["online", "cardtocard"]);
  assert.deepEqual(availablePaymentMethods(null), []);
  assert.equal(shippingLabel([{ id: "s1", name: "Tipax" }], "s1", "en"), "Tipax");
  assert.equal(shippingLabel([{ id: "s1", name: "Tipax" }], "missing", "en"), "");
});

test("store routes match the plugin commerce surface", () => {
  assert.equal(pageRoutePath("src/pages/Products/[slug].jsx"), "/products/:slug");
  assert.equal(pageRoutePath("src/pages/Categories/[slug].jsx"), "/categories/:slug");
  assert.equal(pageRoutePath("src/pages/Shop/Cart.jsx"), "/shop/cart");
  assert.equal(pageRoutePath("src/pages/Shop/Checkout.jsx"), "/shop/checkout");
  assert.equal(pageRoutePath("src/pages/Shop/OrderSuccess.jsx"), "/shop/order-success");
  assert.equal(
    pageRoutePath("src/pages/Shop/CardToCard/[authority].jsx"),
    "/shop/card-to-card/:authority",
  );
  assert.match(read("src/site/Shop.jsx"), /@\/api\/plugins\/ecommerce/);
  assert.match(read("src/site/Chrome.jsx"), /@\/api\/plugins\/contact-info/);
  assert.match(read("src/site/Chrome.jsx"), /@\/api\/plugins\/auth/);
});

test("related products prefer the same category without repeats", () => {
  const related = relatedProducts(config.products, "aero-run", 4);
  assert.equal(related.length, 4);
  assert.ok(!related.some((p) => p.id === "aero-run"));
  assert.equal(related[0].categoryId, "shoes");
});
