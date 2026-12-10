import { APP_ID } from "@/api/joorchin";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { image } from "@/lib/images";
import { Button } from "@/components/ui/button";
import {
  addToCart,
  getCart,
  getProduct,
  listProducts,
} from "@/api/plugins/ecommerce";
import { queryKeys } from "@/api/hooks";
import Chrome, { useLanguage } from "./Chrome";
import { text, words, filterCards, money, number } from "./shared";
import config from "./config.json";

/**
 * Storefront + product detail. Two explicit modes, never mixed silently:
 * - demo (default): illustrated cards from config.json, bag stays in this
 *   browser; clearly labeled sample content.
 * - live: products and the server cart come from the delivered ecommerce
 *   plugin. Failures never fall back to demo content.
 * Prices and totals are always server-owned; this component never computes
 * or submits order amounts.
 */
export default function Shop({ detail = false }) {
  const params = useParams();
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [options, setOptions] = useState({});
  const [compared, setCompared] = useState([]);
  const [bag, setBag] = useState(() => {
    try {
      const b = JSON.parse(localStorage.getItem(`${config.slug}:bag`) || "[]");
      return Array.isArray(b)
        ? b.filter(
            (r) =>
              config.cards.some((c) => c.id === r.id) &&
              Number.isInteger(r.qty) &&
              r.qty > 0 &&
              r.qty <= 99 &&
              Number.isInteger(r.option) &&
              r.option >= 0 &&
              r.option <
                (config.cards.find((c) => c.id === r.id)?.variants?.length || 1),
        )
        : [];
    } catch {
      return [];
    }
  });
  const [liveState, setLive] = useState(false);
  const [products, setProducts] = useState([]);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const configured = Boolean(APP_ID?.trim());
  // Detail view never shows the live list; derive the mode during render
  // instead of syncing state in an effect.
  const live = detail ? false : liveState;

  function saveBag(next) {
    setBag(next);
    try {
      localStorage.setItem(`${config.slug}:bag`, JSON.stringify(next));
    } catch {
      /* optional browser-only bag */
    }
  }

  function add(card) {
    const option = options[card.id] || 0;
    const existing = bag.find((r) => r.id === card.id && r.option === option);
    saveBag(
      existing
        ? bag.map((r) =>
            r === existing ? { ...r, qty: Math.min(99, r.qty + 1) } : r,
          )
        : [...bag, { id: card.id, option, qty: 1 }],
    );
  }

  async function load() {
    if (!configured || pending) return;
    setPending(true);
    setStatus("");
    setLive(true);
    setProducts([]);
    try {
      setProducts(Array.from(await listProducts({ limit: 100 })));
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  async function addLive(row) {
    if (!configured || pending) return;
    setPending(true);
    setStatus("");
    try {
      await addToCart(
        row._id || row.id,
        1,
        row.variants?.[options[row._id || row.id] || 0]?.id ||
          row.variants?.[options[row._id || row.id] || 0]?._id,
      );
      setStatus("pluginAdded");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  // Server cart count for the header link — only when an app identity exists.
  const cartCount = useQuery({
    queryKey: [...queryKeys.plugin("ecommerce"), "cart-count"],
    queryFn: getCart,
    enabled: configured,
    staleTime: 15_000,
    select: (cart) =>
      (cart?.items || []).reduce((sum, line) => sum + (Number(line?.qty) || 0), 0),
  });
  const cartItems = cartCount.data || 0;

  // Product detail: live mode shows the real record (no demo fallback),
  // demo mode shows the matching illustrated card.
  const liveDetail = useQuery({
    queryKey: [...queryKeys.plugin("ecommerce"), "product", params.slug],
    queryFn: () => getProduct(params.slug),
    enabled: detail && configured && Boolean(params.slug),
  });

  const cards = filterCards(config.cards, query, category, lang).filter(
    (c) => !detail || c.id === params.slug,
  );
  const categories = [
    ...new Map(config.cards.map((c) => [c.category.en, c.category])).values(),
  ];
  const compareRows = config.cards.filter((c) => compared.includes(c.id));

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        <section className="hero">
          <div>
            <span className="eyebrow">{t.preview}</span>
            <h1>{text(config.title, lang)}</h1>
            <p className="lead">{text(config.intro, lang)}</p>
            <a className="cta" href="#collection">
              {t.products} ↗
            </a>
          </div>
          <figure>
            <img src={image("hero")} alt={t.illustration} />
            <figcaption>{t.illustration}</figcaption>
          </figure>
        </section>
        <section id="collection" className="collection">
          <div className="section-heading">
            <h2>{t.products}</h2>
            {detail && <Link to="/">← {t.back}</Link>}
            <div className="card-actions">
              <Link className="cart-link" to="/shop/cart">
                {t.cartPage}
                {cartItems > 0 && <span className="cart-badge">{cartItems}</span>}
              </Link>
              <Button
                variant="outline"
                onClick={() => {
                  setLive(false);
                  setStatus("");
                }}
              >
                {t.demo}
              </Button>
              <Button disabled={!configured || pending} onClick={load}>
                {t.liveProducts}
              </Button>
            </div>
          </div>
          <p className="notice">{live ? t.liveHint : t.demoHint}</p>
          {!live && (
            <div className="toolbar">
              <label>
                {t.search}
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <label>
                {t.filter}
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="all">{t.all}</option>
                  {categories.map((c) => (
                    <option key={c.en} value={c.en}>
                      {text(c, lang)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
          <p role="status">{pending ? t.loading : t[status] || status}</p>
          <div className="card-grid">
            {!live
              ? cards.map((card) => (
                  <article key={card.id} className="story-card">
                    <img
                      src={image(`card${config.cards.indexOf(card)}`)}
                      alt={`${t.illustration}: ${text(card.title, lang)}`}
                      loading="lazy"
                    />
                    <div className="card-content">
                      <span className="eyebrow">
                        {text(card.category, lang)}
                      </span>
                      <h3>
                        {detail ? (
                          text(card.title, lang)
                        ) : (
                          <Link to={`/products/${card.id}`}>
                            {text(card.title, lang)} ↗
                          </Link>
                        )}
                      </h3>
                      <p>{text(card.body, lang)}</p>
                      <strong>{money(card.price, lang)}</strong>
                      {card.variants && (
                        <label>
                          {t.variant}
                          <select
                            value={options[card.id] || 0}
                            onChange={(e) =>
                              setOptions({
                                ...options,
                                [card.id]: Number(e.target.value),
                              })
                            }
                          >
                            {card.variants.map((v, i) => (
                              <option key={i} value={i}>
                                {text(v, lang)}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                      {card.specs && (
                        <dl>
                          {Object.entries(card.specs).map(([k, v]) => (
                            <div key={k}>
                              <dt>{k.split(" / ")[lang === "fa" ? 1 : 0]}</dt>
                              <dd>{v}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      <Button onClick={() => add(card)}>{t.addBag}</Button>
                      {config.compare && !detail && (
                        <label className="consent">
                          <input
                            type="checkbox"
                            checked={compared.includes(card.id)}
                            onChange={(e) =>
                              setCompared(
                                e.target.checked
                                  ? [...compared, card.id]
                                  : compared.filter((id) => id !== card.id),
                              )
                            }
                          />
                          {t.compare}
                        </label>
                      )}
                    </div>
                  </article>
                ))
              : detail
                ? liveDetail.isLoading ? (
                    <p>{t.loading}</p>
                  ) : liveDetail.isError ? (
                    <p className="notice">{t.error}</p>
                  ) : liveDetail.data ? (
                    <article className="story-card detail-card">
                      <div className="card-content">
                        <span className="eyebrow">{t.live}</span>
                        <h3>
                          {liveDetail.data.name || liveDetail.data.title}
                        </h3>
                        <p>{liveDetail.data.description}</p>
                        {liveDetail.data.attributeList?.length > 0 && (
                          <dl>
                            {liveDetail.data.attributeList.map((row) => (
                              <div key={row.key}>
                                <dt>{row.label}</dt>
                                <dd>{String(row.value ?? "")}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {liveDetail.data.variants?.length > 0 && (
                          <label>
                            {t.variant}
                            <select
                              value={options[liveDetail.data._id || liveDetail.data.id] || 0}
                              onChange={(e) =>
                                setOptions({
                                  ...options,
                                  [liveDetail.data._id || liveDetail.data.id]:
                                    Number(e.target.value),
                                })
                              }
                            >
                              {liveDetail.data.variants.map((v, i) => (
                                <option key={v._id || i} value={i}>
                                  {v.name || v.title || number(i + 1, lang)}
                                </option>
                              ))}
                            </select>
                          </label>
                        )}
                        <Button disabled={pending} onClick={() => addLive(liveDetail.data)}>
                          {t.pluginCart}
                        </Button>
                      </div>
                    </article>
                  ) : null
                : products.map((row) => {
                    const id = row._id || row.id;
                    return (
                      <article className="story-card" key={id}>
                        <div className="card-content">
                          <span className="eyebrow">{t.live}</span>
                          <h3>
                            {typeof row.name === "string" ? row.name : row.title}
                          </h3>
                          <p>{row.description}</p>
                          <p>
                            {lang === "fa"
                              ? "قیمت و موجودی در سرور بررسی می‌شود."
                              : "Price and availability are verified by the server."}
                          </p>
                          {row.variants?.length > 0 && (
                            <label>
                              {t.variant}
                              <select
                                value={options[id] || 0}
                                onChange={(e) =>
                                  setOptions({
                                    ...options,
                                    [id]: Number(e.target.value),
                                  })
                                }
                              >
                                {row.variants.map((v, i) => (
                                  <option key={v._id || i} value={i}>
                                    {v.name || v.title || number(i + 1, lang)}
                                  </option>
                                ))}
                              </select>
                            </label>
                          )}
                          <Button disabled={pending} onClick={() => addLive(row)}>
                            {t.pluginCart}
                          </Button>
                        </div>
                      </article>
                    );
                  })}
          </div>
          {!pending && !(live ? products : detail ? cards : cards).length && (
            <p>{t.empty}</p>
          )}
          {config.note && <p className="notice">{text(config.note, lang)}</p>}
          {compareRows.length > 0 && (
            <section>
              <h2>{t.compare}</h2>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>{t.products}</th>
                      {compareRows.map((c) => (
                        <th key={c.id}>{text(c.title, lang)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ...new Set(
                        compareRows.flatMap((c) => Object.keys(c.specs)),
                      ),
                    ].map((k) => (
                      <tr key={k}>
                        <th>{k.split(" / ")[lang === "fa" ? 1 : 0]}</th>
                        {compareRows.map((c) => (
                          <td key={c.id}>{c.specs[k] || "—"}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </section>
        <section className="contact" id="contact">
          <div>
            <h2>{t.cart}</h2>
            <p>{t.unavailable}</p>
          </div>
          <div>
            {!bag.length && <p>{t.emptyBag}</p>}
            {bag.map((r, i) => {
              const card = config.cards.find((c) => c.id === r.id);
              return (
                <div className="bag-row" key={`${r.id}-${r.option}`}>
                  <div>
                    <strong>{text(card.title, lang)}</strong>
                    {card.variants && (
                      <p>{text(card.variants[r.option], lang)}</p>
                    )}
                    <p>{money(card.price * r.qty, lang)}</p>
                  </div>
                  <label>
                    {t.quantity}
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={r.qty}
                      onChange={(e) => {
                        const qty = Number(e.target.value);
                        if (Number.isInteger(qty) && qty >= 1 && qty <= 99)
                          saveBag(
                            bag.map((v, j) => (i === j ? { ...v, qty } : v)),
                          );
                      }}
                    />
                  </label>
                  <Button
                    variant="outline"
                    onClick={() => saveBag(bag.filter((_, j) => i !== j))}
                  >
                    {t.remove}
                  </Button>
                </div>
              );
            })}
            {bag.length > 0 && (
              <>
                <p>
                  <strong>
                    {t.total}:{" "}
                    {money(
                      bag.reduce(
                        (n, r) =>
                          n +
                          config.cards.find((c) => c.id === r.id).price * r.qty,
                        0,
                      ),
                      lang,
                    )}
                  </strong>
                </p>
                <Button variant="outline" onClick={() => saveBag([])}>
                  {t.clear}
                </Button>
              </>
            )}
          </div>
        </section>
      </main>
    </Chrome>
  );
}
