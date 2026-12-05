import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import {
  EMAIL_RE,
  bagCount,
  bagTotal,
  displayDate,
  money,
  number,
  relatedProducts,
  searchProducts,
  sortProducts,
  text,
  validateBag,
  words,
} from "../src/site/shared.js";
import { subscribe } from "../src/site/persistence.js";
import { pageRoutePath } from "../src/lib/page-routes.js";

const config = JSON.parse(
  readFileSync(new URL("../src/site/config.json", import.meta.url)),
);
const assets = JSON.parse(
  readFileSync(new URL("../joorchin/assets.json", import.meta.url)),
);
const models = JSON.parse(
  readFileSync(new URL("../joorchin/models.json", import.meta.url)),
);

test("bilingual copy is complete and actually translated", () => {
  assert.deepEqual(Object.keys(words.en).sort(), Object.keys(words.fa).sort());
  for (const key of Object.keys(words.en))
    for (const lang of ["en", "fa"]) assert.ok(words[lang][key], `${lang}.${key}`);
  assert.notEqual(text(config.title, "en"), text(config.title, "fa"));
  assert.notEqual(money(640, "en"), money(640, "fa"));
  assert.notEqual(number(1200, "en"), number(1200, "fa"));
  assert.notEqual(displayDate("2026-10-02", "en"), displayDate("2026-10-02", "fa"));
  assert.equal(text({ en: "Only EN" }, "fa"), "Only EN");
});

test("catalog copy, images and prices are declared for every piece", () => {
  assert.equal(config.slug, "maison-corbeau");
  assert.equal(config.type, "shop");
  for (const key of ["brand", "title", "intro", "tagline"])
    for (const lang of ["en", "fa"]) assert.ok(config[key][lang], `${key}.${lang}`);
  assert.ok(config.products.length >= 6);
  const ids = new Set();
  for (const card of config.products) {
    assert.ok(!ids.has(card.id), `duplicate product ${card.id}`);
    ids.add(card.id);
    assert.ok(Number.isFinite(card.price) && card.price > 0, card.id);
    if (card.compareAt) assert.ok(card.compareAt > card.price, card.id);
    for (const lang of ["en", "fa"])
      for (const key of ["title", "body", "detail", "category", "color"])
        assert.ok(card[key]?.[lang], `${card.id}.${key}.${lang}`);
    assert.ok(card.variants.length > 0, `${card.id} variants`);
    for (const variant of card.variants)
      for (const lang of ["en", "fa"]) assert.ok(variant[lang]);
    assert.ok(card.specs.length > 0, `${card.id} specs`);
    assert.ok(config.collections.some((c) => c.id === card.collection));
    assert.ok(Object.hasOwn(assets, card.image), `${card.id} image declared`);
  }
  for (const collection of config.collections)
    assert.ok(Object.hasOwn(assets, collection.image));
  for (const entry of config.journal) {
    assert.ok(Object.hasOwn(assets, entry.image));
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("commerce models belong to the plugin; only the newsletter is declared", () => {
  assert.deepEqual(models.map((m) => m.name), ["newsletter"]);
  const [newsletter] = models;
  assert.deepEqual(Object.keys(newsletter.schemaDefinition.permissions.create), [
    "public",
  ]);
  assert.deepEqual(newsletter.schemaDefinition.required, [
    "email",
    "consent",
    "language",
  ]);
  assert.deepEqual(newsletter.schemaDefinition.properties.language.enum, [
    "en",
    "fa",
  ]);
});

test("search works in both scripts and respects collection + category", () => {
  assert.equal(searchProducts(config.products, "coat", "all").length, 2);
  assert.equal(searchProducts(config.products, "پالتو", "all", "outerwear").length, 1);
  assert.equal(searchProducts(config.products, "PALTU", "all").length, 0);
  assert.equal(searchProducts(config.products, "silk", "dresses").length, 2);
  assert.equal(searchProducts(config.products, "", "tailoring").length, 3);
  assert.equal(searchProducts(config.products, "silk", "tailoring").length, 0);
  // Persian yeh/kaf variants normalise together.
  assert.equal(searchProducts(config.products, "پيراهن", "all").length > 0, true);
});

test("sorting and related pieces are deterministic", () => {
  const asc = sortProducts(config.products, "price-asc").map((p) => p.price);
  assert.deepEqual(asc, [...asc].sort((a, b) => a - b));
  const desc = sortProducts(config.products, "price-desc").map((p) => p.price);
  assert.deepEqual(desc, [...desc].sort((a, b) => b - a));
  const featured = sortProducts(config.products, "featured");
  assert.deepEqual(
    featured.map((card) => card.id),
    config.products.map((card) => card.id),
  );
  const related = relatedProducts(config.products, "long-coat", 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((card) => card.id !== "long-coat"));
  // The long coat is the only outerwear piece, so the row falls back to the
  // next pieces in catalog order rather than repeating the current one.
  assert.deepEqual(
    related.map((card) => card.id),
    ["silk-slip", "tailored-trousers", "poplin-shirt"],
  );
  assert.deepEqual(relatedProducts(config.products, "missing", 3), []);
});

test("the demo bag rejects stale, tampered and out-of-range rows", () => {
  const rows = [
    { id: "long-coat", option: 0, qty: 2 },
    { id: "silk-slip", option: 3, qty: 1 },
    { id: "silk-slip", option: 9, qty: 1 },
    { id: "long-coat", option: 0, qty: 0 },
    { id: "long-coat", option: 0, qty: 21 },
    { id: "long-coat", option: 0, qty: 1.5 },
    { id: "ghost", option: 0, qty: 1 },
    null,
    "nope",
  ];
  const clean = validateBag(rows, config.products);
  assert.deepEqual(clean, [
    { id: "long-coat", option: 0, qty: 2 },
    { id: "silk-slip", option: 3, qty: 1 },
  ]);
  assert.deepEqual(validateBag({ not: "an array" }, config.products), []);
  assert.equal(bagCount(clean), 3);
  assert.equal(bagTotal(clean, config.products), 640 * 2 + 380);
});

test("newsletter writes never call the transport when they cannot persist", async () => {
  let calls = 0;
  const create = async () => {
    calls += 1;
    return { _id: "row" };
  };
  const valid = { email: "me@example.com", consent: true, language: "en" };

  await assert.rejects(subscribe(create, "", valid), /identity/i);
  await assert.rejects(subscribe(create, "app", { ...valid, email: "bad" }), /email/i);
  await assert.rejects(subscribe(create, "app", { ...valid, language: "de" }), /language/i);
  await assert.rejects(subscribe(create, "app", { ...valid, consent: false }), /consent/i);
  assert.equal(calls, 0);
  assert.equal(EMAIL_RE.test("me@example.com"), true);
  assert.equal(EMAIL_RE.test("me@example"), false);
});

test("newsletter saves acknowledge only real persistence and keep the language", async () => {
  const calls = [];
  const payload = { email: "  ME@Example.com ", consent: true, language: "fa" };
  const row = await subscribe(async (...args) => {
    calls.push(args);
    return { _id: "server-row" };
  }, "app", payload);
  assert.equal(row._id, "server-row");
  assert.deepEqual(calls[0], [
    "newsletter",
    {
      email: "me@example.com",
      consent: true,
      language: "fa",
      source: "footer",
    },
  ]);
  await assert.rejects(
    subscribe(async () => {
      throw new Error("denied");
    }, "app", payload),
    /denied/,
  );
  await assert.rejects(subscribe(async () => ({}), "app", payload), /persisted/i);
});

test("every page route exists and the shop links resolve", () => {
  const pages = [
    "Home.jsx",
    "Shop.jsx",
    "Collections.jsx",
    "Atelier.jsx",
    "Journal.jsx",
    "Products/[slug].jsx",
    "Journal/[slug].jsx",
  ];
  for (const page of pages)
    assert.ok(
      existsSync(resolve(process.cwd(), "src/pages", page)),
      `missing ${page}`,
    );
  assert.equal(pageRoutePath("src/pages/Products/[slug].jsx"), "/products/:slug");
  assert.equal(pageRoutePath("src/pages/Journal/[slug].jsx"), "/journal/:slug");
  assert.equal(pageRoutePath("src/pages/Shop.jsx"), "/shop");
  assert.equal(pageRoutePath("src/pages/Home.jsx"), "/");
  const shop = readFileSync("src/site/Shop.jsx", "utf8");
  assert.match(shop, /@\/api\/plugins\/ecommerce/);
  const chrome = readFileSync("src/site/Chrome.jsx", "utf8");
  assert.match(chrome, /className={`template /);
  const state = readFileSync("src/site/state.jsx", "utf8");
  assert.match(state, /documentElement\.dir/);
  assert.match(state, /documentElement\.lang/);
  const checkout = readFileSync("src/site/Product.jsx", "utf8");
  assert.doesNotMatch(
    `${shop}${checkout}`,
    /localStorage\.setItem\([^)]*order|fakeOrder|orderConfirmed = true/,
  );
});
