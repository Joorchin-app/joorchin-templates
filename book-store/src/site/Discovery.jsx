import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { searchProducts, listCategories, listCollections } from "@/api/plugins/ecommerce";
import { listPosts, getPost, getPage, getRelatedPosts } from "@/api/plugins/cms";
import { submitContactMessage } from "@/api/plugins/forms";
import { listFaqs } from "@/api/plugins/faq-kb";
import { ArticleSeo, FaqSeo } from "@/seo/EntitySeo";
import Chrome, { useLanguage } from "./Chrome";
import "./template.css";

const nameOf = (row) => row?.title || row?.name || row?.label || "";
const authorOf = (row) => typeof row?.author === "string" ? row.author : row?.author?.name || row?.authorName || "";
const coverOf = (row) => row?.image || row?.cover || row?.thumbnail || row?.images?.[0] || "";
function useLoad(fn, key) {
  const [state, setState] = useState({ loading: true, error: "", data: null });
  // fn is intentionally keyed by `key`; callers create it inline and should not reload on every render.
  useEffect(() => {
    let alive = true;
    Promise.resolve().then(() => {
      if (alive) setState({ loading: true, error: "", data: null });
      return fn();
    }).then((data) => {
      if (alive) setState({ loading: false, error: "", data });
    }).catch((error) => {
      if (alive) setState({ loading: false, error: error?.message || "Unable to load this content.", data: null });
    });
    return () => { alive = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}
function PageFrame({ children, title, kicker = "MARGIN BOOKS · FIELD NOTES" }) {
  const [lang, setLang] = useLanguage();
  return <Chrome lang={lang} setLang={setLang}><main id="main" className="feature-page"><header className="feature-header"><span className="eyebrow">{kicker}</span><h1>{title}</h1></header>{children}</main></Chrome>;
}
function States({ loading, error, empty, children, retry }) {
  if (loading) return <p className="catalog-state" role="status">Finding the right pages…</p>;
  if (error) return <div className="catalog-state error-state" role="alert"><h2>We couldn’t load this content.</h2><p>{error}</p><button className="quick-add" onClick={retry}>Try again</button></div>;
  if (empty) return <p className="catalog-state">{empty}</p>;
  return children;
}
function BookLinks({ books }) {
  if (!books?.length) return <p className="catalog-state">No books found on this shelf.</p>;
  return <div className="book-grid">{books.map((book, index) => <article className={`book-tile tone-${index % 5}`} key={book._id || book.id}><Link className="cover-link" to={`/products/${book.slug || book._id || book.id}`} aria-label={`View ${nameOf(book)}`}>{coverOf(book) ? <img src={coverOf(book)} alt={nameOf(book)} loading="lazy" /> : <div className="cover-placeholder"><span>{nameOf(book)}</span><small>{authorOf(book)}</small></div>}</Link><div className="tile-info"><div><Link className="tile-title" to={`/products/${book.slug || book._id || book.id}`}>{nameOf(book)}</Link><p>{authorOf(book)}</p></div></div></article>)}</div>;
}
export function CategoryIndex() {
  const data = useLoad(() => listCategories(), "categories");
  return <PageFrame title="Browse by feeling."><States {...data} empty="No categories have been published yet."><div className="feature-list">{(data.data || []).map((category, index) => <Link key={category._id || category.id} to={`/categories/${category.slug || category._id || category.id}`}><small>{String(index + 1).padStart(2, "0")}</small><strong>{nameOf(category)}</strong><span>Explore shelf ↗</span></Link>)}</div></States></PageFrame>;
}
export function CategoryDetail() {
  const { slug } = useParams();
  const data = useLoad(async () => {
    const categories = await listCategories();
    const category = categories.find((item) => item.slug === slug || item._id === slug || item.id === slug);
    if (!category) throw new Error("This shelf does not exist or is not published.");
    const books = await searchProducts({ categoryId: category._id || category.id, limit: 60 });
    return { category, books: Array.from(books || []) };
  }, slug);
  return <PageFrame title={nameOf(data.data?.category) || "A shelf of its own."}><States loading={data.loading} error={data.error} retry={() => location.reload()} empty={data.data && !data.data.books.length ? "This shelf is waiting for its first book." : null}><BookLinks books={data.data?.books || []} /></States></PageFrame>;
}
export function AuthorIndex() {
  const data = useLoad(() => searchProducts({ limit: 100 }), "authors");
  const books = data.data || [];
  const authors = [...new Set(books.map(authorOf).filter(Boolean))].sort();
  return <PageFrame title="The minds behind the pages."><States loading={data.loading} error={data.error} retry={() => location.reload()} empty={!data.loading && !data.error && !authors.length ? "Authors appear here when the live catalog includes author names." : null}><div className="author-list">{authors.map((author, index) => <section key={author}><span className="eyebrow">AUTHOR / {String(index + 1).padStart(2, "0")}</span><h2><Link to={`/authors/${encodeURIComponent(author.toLowerCase().replaceAll(" ", "-"))}`}>{author}</Link></h2><p>{books.filter((book) => authorOf(book) === author).length} titles in our shelves</p><BookLinks books={books.filter((book) => authorOf(book) === author)} /></section>)}</div></States></PageFrame>;
}
export function AuthorDetail() {
  const { slug } = useParams();
  const data = useLoad(() => searchProducts({ q: decodeURIComponent(slug).replaceAll("-", " "), limit: 100 }), slug);
  const books = (data.data || []).filter((book) => authorOf(book).toLowerCase().replaceAll(" ", "-") === slug.toLowerCase() || authorOf(book).toLowerCase() === decodeURIComponent(slug).replaceAll("-", " ").toLowerCase());
  return <PageFrame title={authorOf(books[0]) || decodeURIComponent(slug).replaceAll("-", " ")} kicker="A READER’S GUIDE TO THE AUTHOR"><States loading={data.loading} error={data.error} retry={() => location.reload()} empty={!data.loading && !data.error ? "No books by this author are in the live catalog yet." : null}><BookLinks books={books} /></States></PageFrame>;
}
export function Journal() {
  const data = useLoad(() => listPosts({ limit: 30 }), "journal");
  return <PageFrame title="Between the covers." kicker="THE MARGIN · JOURNAL"><States loading={data.loading} error={data.error} retry={() => location.reload()} empty="Our editors are preparing their first stories."><div className="journal-grid">{(data.data || []).map((post, index) => <article key={post._id || post.id}><span className="eyebrow">{post.category || post.tag || `READING NOTE ${String(index + 1).padStart(2, "0")}`}</span><h2><Link to={`/journal/${post.slug || post._id || post.id}`}>{nameOf(post)}</Link></h2><p>{post.excerpt || post.summary || "A note from our editorial desk."}</p><Link className="text-link" to={`/journal/${post.slug || post._id || post.id}`}>Read the story ↗</Link></article>)}</div></States></PageFrame>;
}
export function JournalArticle() {
  const { slug } = useParams();
  const data = useLoad(async () => ({ post: await getPost(slug), related: await getRelatedPosts(slug).catch(() => []) }), slug);
  return <PageFrame title={nameOf(data.data?.post) || "A story from the journal."} kicker="THE MARGIN · JOURNAL">{data.data?.post && <ArticleSeo post={data.data.post} publisher="Margin Books" />}<States loading={data.loading} error={data.error} retry={() => location.reload()}><article className="long-read"><p className="eyebrow">{data.data?.post?.author || "MARGIN BOOKS EDITORS"}</p><p className="article-body">{data.data?.post?.content || data.data?.post?.body || data.data?.post?.html || data.data?.post?.excerpt || ""}</p><h2>Continue reading</h2><div className="journal-grid">{(data.data?.related || []).map((post, index) => <article key={post._id || post.id || index}><span className="eyebrow">MORE FROM THE JOURNAL</span><h2><Link to={`/journal/${post.slug || post._id || post.id}`}>{nameOf(post)}</Link></h2><p>{post.excerpt || post.summary || ""}</p></article>)}</div></article></States></PageFrame>;
}
export function Contact() {
  const [lang, setLang] = useLanguage();
  const [state, setState] = useState("");
  const send = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setState("sending");
    try {
      await submitContactMessage({ name: fields.name, email: fields.email, message: `${fields.subject}\n\n${fields.message}` });
      form.reset(); setState("sent");
    } catch (error) { setState(error?.message || "Your message could not be sent. Please try again."); }
  };
  return <Chrome lang={lang} setLang={setLang}><main id="main" className="feature-page"><header className="feature-header"><span className="eyebrow">A HUMAN ON THE OTHER SIDE</span><h1>Let’s talk books.</h1><p>Questions about an order, a title, or what to read next? Send us a note.</p></header><form className="contact-form" onSubmit={send}><label>Your name<input name="name" required autoComplete="name" /></label><label>Email address<input name="email" type="email" required autoComplete="email" /></label><label>Subject<input name="subject" required /></label><label>Your message<textarea name="message" rows="6" required /></label><button className="book-cta" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send a note ↗"}</button><p role="status">{state === "sent" ? "Message received by the Joorchin forms service." : state && state !== "sending" ? state : ""}</p></form></main></Chrome>;
}
export function Faq() {
  const data = useLoad(() => listFaqs(), "faq");
  const faqs = data.data?.items || data.data || [];
  return <PageFrame title="A few useful answers." kicker="HELP · FREQUENTLY ASKED">{!data.loading && <FaqSeo entries={faqs} />}<States loading={data.loading} error={data.error} retry={() => location.reload()} empty="The shop has not published any answers yet."><div className="faq-list">{faqs.map((faq, index) => <details key={faq._id || faq.id || index}><summary>{faq.question || faq.title}</summary><p>{faq.answer || faq.content}</p></details>)}</div></States><p className="faq-contact">Still wondering? <Link to="/contact">Talk to a bookseller ↗</Link></p></PageFrame>;
}
export function Policy() {
  const { slug } = useParams();
  const data = useLoad(() => getPage(slug), slug);
  return <PageFrame title={data.data?.title || slug?.replaceAll("-", " ") || "Store information"} kicker="MARGIN BOOKS · POLICIES"><States loading={data.loading} error={data.error} retry={() => location.reload()}><article className="article-body policy-content">{data.data?.content || data.data?.body || data.data?.text || "This information has not been published by the shop yet. Please contact us for verified details."}</article></States></PageFrame>;
}
export function CollectionIndex() {
  const data = useLoad(() => listCollections(), "collections");
  return <PageFrame title="A collection, not a ranking." kicker="CURATED BY OUR BOOKSELLERS"><States loading={data.loading} error={data.error} retry={() => location.reload()} empty="Curated collections will appear when published in Joorchin."><div className="feature-list">{(data.data || []).map((collection, index) => <Link key={collection._id || collection.id} to={`/collections/${collection.slug || collection._id || collection.id}`}><small>EDIT / {String(index + 1).padStart(2, "0")}</small><strong>{nameOf(collection)}</strong><span>{collection.description || "Open the collection ↗"}</span></Link>)}</div></States></PageFrame>;
}
export function CollectionDetail() {
  const { slug } = useParams();
  const data = useLoad(async () => {
    const collections = await listCollections();
    const collection = collections.find((item) => item.slug === slug || item._id === slug || item.id === slug);
    if (!collection) throw new Error("This collection is not available.");
    const books = await searchProducts({ collectionId: collection.slug || collection._id || collection.id, limit: 60 });
    return { collection, books: Array.from(books || []) };
  }, slug);
  return <PageFrame title={nameOf(data.data?.collection) || "A reading list."} kicker="A MARGIN BOOKS EDIT"><States loading={data.loading} error={data.error} retry={() => location.reload()} empty={data.data && !data.data.books.length ? "No books have been added to this collection yet." : null}><p className="collection-intro">{data.data?.collection?.description || ""}</p><BookLinks books={data.data?.books || []} /></States></PageFrame>;
}
