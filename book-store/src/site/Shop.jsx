import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { APP_ID } from "@/api/joorchin";
import { CartContext } from "@/lib/cart-context";
import { getProduct, listCategories, searchProducts } from "@/api/plugins/ecommerce";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "./Chrome";
import { formatMoney } from "@/lib/money";
import BookReviews from "./BookReviews";
import { ProductSeo } from "@/seo/EntitySeo";

const value = (obj, ...keys) => keys.map((key) => obj?.[key]).find((v) => v != null && v !== "") ?? "";
const label = (item) => value(item, "title", "name", "label");
const imageUrl = (product) => value(product, "image", "cover", "thumbnail", "imageUrl") || product?.images?.[0] || "";

export default function Shop({ detail = false }) {
  const { slug } = useParams();
  const [lang, setLang] = useLanguage();
  const cart = useContext(CartContext) || { currency: "IRR", mutating: false, addItem: async () => { throw new Error("The Joorchin cart is not available."); } };
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const configured = Boolean(APP_ID?.trim());

  async function loadCatalog() {
    if (!configured) { setLoading(false); return; }
    setLoading(true); setError("");
    try {
      const [rows, facets] = await Promise.all([
        searchProducts({ q: query.trim() || undefined, categoryId: category || undefined, sort, limit: 48, facets: "true" }),
        listCategories(),
      ]);
      setProducts(Array.from(rows || []));
      setCategories(Array.from(facets || []));
    } catch (err) {
      setProducts([]); setError(err?.message || "The catalog could not be loaded.");
    } finally { setLoading(false); }
  }

  useEffect(() => { const timer = window.setTimeout(loadCatalog, 220); return () => window.clearTimeout(timer); }, [configured, query, category, sort]);
  useEffect(() => {
    if (!detail || !slug || !configured) return;
    let active = true;
    getProduct(slug).catch(async () => { const matches = await searchProducts({ q: slug, limit: 10 }); return Array.from(matches || []).find((row) => row.slug === slug || row._id === slug || row.id === slug); }).then((row) => { if (active) { if (row) setSelected(row); else setError(lang === "fa" ? "این کتاب پیدا نشد." : "This book could not be found."); } }).catch((err) => { if (active) setError(err?.message || "Book details are unavailable."); });
    return () => { active = false; };
  }, [detail, slug, configured]);

  const addBook = async (book) => {
    try {
      const id = book._id || book.id;
      const variant = book.variants?.[0];
      await cart.addItem(id, 1, variant?._id || variant?.id);
      setNotice(lang === "fa" ? "به سبد خرید اضافه شد." : "Added to your server cart.");
    } catch (err) { setNotice(err?.message || (lang === "fa" ? "افزودن به سبد خرید انجام نشد." : "Could not add this book.")); }
  };
  const title = (book) => label(book) || (lang === "fa" ? "بدون عنوان" : "Untitled book");
  const price = (book) => {
    const amount = value(book, "salePrice", "sale_price", "price", "unitPrice");
    try { return formatMoney(Number(amount), book.currency || cart.currency); } catch { return amount ? String(amount) : ""; }
  };

  return <Chrome lang={lang} setLang={setLang}>
    <main id="main" className="bookstore">
      {detail && selected && <ProductSeo product={selected} brand="Margin Books" />}
      {!detail && <>
        <section className="book-hero">
          <div className="hero-copy"><span className="eyebrow">{lang === "fa" ? "کتاب‌فروشی مستقل · نیویورک" : "AN INDEPENDENT BOOKSHOP · NEW YORK"}</span>
            <h1>{lang === "fa" ? "برای آنچه هنوز نخوانده‌اید." : <>A room for<br/><em>what’s next.</em></>}</h1>
            <p>{lang === "fa" ? "کتاب‌هایی برای مکث، کشف و نگاه دوباره." : "Books for the curious, the slow afternoons, and the ideas that stay with you."}</p>
            <a className="book-cta" href="#catalog">{lang === "fa" ? "ورود به قفسه‌ها" : "Explore the shelves"}<span aria-hidden="true">↘</span></a>
          </div>
          <div className="hero-art" aria-label={lang === "fa" ? "چیدمان کتاب‌ها" : "A sculptural arrangement of books"}>
            <span className="art-sun"/><span className="art-book book-a">MARGIN<br/>NOTES</span><span className="art-book book-b">THE<br/>UNSEEN<br/>WORLD</span><span className="art-book book-c">A FIELD<br/>GUIDE</span><small>VOL. 01 &nbsp; / &nbsp; READ WIDELY</small>
          </div>
          <div className="hero-index"><span>01 — 04</span><span>{lang === "fa" ? "انتخاب‌های این هفته" : "A WEEKLY READING LIST"}</span></div>
        </section>
        <section className="manifesto"><span className="eyebrow">{lang === "fa" ? "با دقت انتخاب شده" : "A NOTE FROM THE BOOKSELLER"}</span><p>{lang === "fa" ? "هر کتاب، دری به جهانی دیگر است. ما مجموعه‌ای کوچک و دقیق گرد آورده‌ایم تا کتاب بعدی شما را به یک کشف بدل کنیم." : <>The right book doesn’t just fill an afternoon.<br/><i>It rearranges the room you carry inside you.</i></>}</p><span className="manifesto-mark">M.</span></section>
      </>}
      <section id="catalog" className="catalog-section">
        <header className="catalog-heading"><div><span className="eyebrow">{detail ? (lang === "fa" ? "جزئیات کتاب" : "FROM OUR SHELVES") : (lang === "fa" ? "فهرست کتاب‌ها" : "THE BOOKROOM · CURRENT CATALOG")}</span><h2>{detail ? (selected ? title(selected) : (lang === "fa" ? "کتاب" : "The book")) : (lang === "fa" ? "همه قفسه‌ها" : "Find your next chapter.")}</h2></div><span className="catalog-count">{loading ? "···" : `${products.length.toString().padStart(2, "0")} ${lang === "fa" ? "عنوان" : "TITLES"}`}</span></header>
        <div className="catalog-tools"><label className="search-field"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang === "fa" ? "جستجو در عنوان، نویسنده…" : "Search title, author, ISBN…"} aria-label={lang === "fa" ? "جستجوی کتاب‌ها" : "Search books"}/></label><label className="filter-field"><span>{lang === "fa" ? "موضوع" : "SHELF"}</span><select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">{lang === "fa" ? "همه موضوع‌ها" : "All categories"}</option>{categories.map((item) => <option key={item._id || item.id || item.slug} value={item._id || item.id}>{label(item)}</option>)}</select></label><label className="filter-field"><span>{lang === "fa" ? "مرتب‌سازی" : "SORT BY"}</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">{lang === "fa" ? "تازه‌ترین" : "Recently added"}</option><option value="price_asc">{lang === "fa" ? "قیمت: کم به زیاد" : "Price: low to high"}</option><option value="price_desc">{lang === "fa" ? "قیمت: زیاد به کم" : "Price: high to low"}</option></select></label></div>
        {notice && <p className="notice" role="status">{notice}</p>}
        {!configured && <div className="catalog-state"><span>01 / SETUP</span><h3>{lang === "fa" ? "فهرست زنده پس از اتصال فروشگاه نمایش داده می‌شود." : "Your shelves are ready to be filled."}</h3><p>{lang === "fa" ? "این قالب به فهرست محصولات Joorchin متصل است؛ برای نمایش کتاب‌ها، برنامه را وارد و افزونه فروشگاه را پیکربندی کنید." : "This storefront reads books directly from the Joorchin commerce catalog. Import the app and configure the shop to publish your first title."}</p></div>}
        {loading && configured && <div className="catalog-state" role="status">{lang === "fa" ? "در حال بارگذاری قفسه‌ها…" : "Finding the right shelves…"}</div>}
        {error && <div className="catalog-state error-state" role="alert"><h3>{lang === "fa" ? "بارگذاری انجام نشد" : "We couldn’t reach the shelves."}</h3><p>{error}</p><Button variant="outline" onClick={loadCatalog}>{lang === "fa" ? "تلاش دوباره" : "Try again"}</Button></div>}
        {!loading && configured && !error && !products.length && <div className="catalog-state"><span>—</span><h3>{lang === "fa" ? "هنوز کتابی در این قفسه نیست." : "A little room for a first edition."}</h3><p>{lang === "fa" ? "بعداً دوباره سر بزنید یا عبارت دیگری جستجو کنید." : "No live catalog matches yet. Try another search, or check back soon."}</p></div>}
        {detail && selected && <article className="book-detail"><div className="detail-cover">{imageUrl(selected) ? <img src={imageUrl(selected)} alt={title(selected)} /> : <div className="cover-placeholder"><span>{title(selected)}</span><small>{value(selected, "author", "authorName")}</small></div>}</div><div className="detail-copy"><span className="eyebrow">{value(selected, "category", "genre") || (lang === "fa" ? "از مجموعه ما" : "A MARGIN BOOKS EDITION")}</span><h1>{title(selected)}</h1><p className="book-author">{value(selected, "author", "authorName")}</p><p className="detail-description">{value(selected, "description", "shortDescription")}</p><div className="detail-meta">{[ ["ISBN", value(selected, "isbn")], [lang === "fa" ? "ناشر" : "PUBLISHER", value(selected, "publisher")], [lang === "fa" ? "صفحات" : "PAGES", value(selected, "pages", "pageCount")] ].filter(([,v]) => v).map(([k,v]) => <div key={k}><small>{k}</small><span>{v}</span></div>)}</div><div className="buy-line"><strong>{price(selected)}</strong><Button onClick={() => addBook(selected)} disabled={!configured || cart.mutating}>{lang === "fa" ? "افزودن به سبد" : "Add to bag"}</Button></div><Link to="/" className="back-link">← {lang === "fa" ? "بازگشت به کتاب‌ها" : "Back to the bookroom"}</Link></div></article>}
        {detail && selected && <BookReviews product={selected} />}
        {!detail && <div className="book-grid">{products.map((book, index) => <article className={`book-tile tone-${index % 5}`} key={book._id || book.id}><Link className="cover-link" to={`/products/${book.slug || book._id || book.id}`} aria-label={`${lang === "fa" ? "مشاهده" : "View"} ${title(book)}`}>{imageUrl(book) ? <img src={imageUrl(book)} alt={title(book)} loading="lazy"/> : <div className="cover-placeholder"><span>{title(book)}</span><small>{value(book, "author", "authorName")}</small></div>}<span className="cover-number">{String(index + 1).padStart(2,"0")}</span></Link><div className="tile-info"><div><Link to={`/products/${book.slug || book._id || book.id}`} className="tile-title">{title(book)}</Link><p>{value(book, "author", "authorName")}</p></div><strong>{price(book)}</strong></div><button className="quick-add" onClick={() => addBook(book)} disabled={cart.mutating}>{lang === "fa" ? "+ افزودن" : "+ Add to bag"}</button></article>)}</div>}
      </section>
      {!detail && <section className="closing-note"><span className="eyebrow">{lang === "fa" ? "خواندن، به شیوه خودتان" : "A BOOKSHOP FOR THE LONG WAY HOME"}</span><p>{lang === "fa" ? "با کنجکاوی بخوانید. دوباره بخوانید. به حاشیه‌ها یادداشت اضافه کنید." : <>Read with curiosity.<br/><em>Leave a little margin for wonder.</em></>}</p><a href="#main">{lang === "fa" ? "بازگشت به بالا ↑" : "Back to the beginning ↑"}</a></section>}
    </main>
  </Chrome>;
}
