import { useCallback } from "react";
import { Search as SearchIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { searchProducts } from "@/api/plugins/ecommerce";
import { SeoHead } from "@/seo/SeoHead";
import CatalogResults from "@/components/store/CatalogResults";
import { normalizePersianSearch } from "@/lib/persian-format";
import { useSdkResource } from "@/lib/use-sdk-resource";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = normalizePersianSearch(searchParams.get("q"));

  const loader = useCallback(() => searchProducts({ q: query, limit: 24 }), [query]);
  const result = useSdkResource(loader, { enabled: Boolean(query), key: query });

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = normalizePersianSearch(data.get("q"));
    if (next) setSearchParams({ q: next });
    else setSearchParams({});
  }

  return (
    <>
      <SeoHead title="جست‌وجوی کالا | فرم و خانه" description="جست‌وجوی مبلمان و دکور خانه در فروشگاه فرم و خانه." />
      <main id="main" className="fh-main fh-page fh-search-page">
        <div className="fh-container">
          <div className="fh-page-heading">
            <h1>جست‌وجوی کالا</h1>
            <p>نام کالا یا چیزی را که برای خانه‌تان می‌خواهید بنویسید.</p>
          </div>
          <form className="fh-search-form" onSubmit={handleSubmit} role="search" key={query}>
            <label htmlFor="fh-search-query">جست‌وجو در فروشگاه</label>
            <div className="fh-search-form__control">
              <SearchIcon aria-hidden="true" size={20} strokeWidth={1.6} />
              <input id="fh-search-query" name="q" type="search" defaultValue={query} placeholder="برای نمونه: میز ناهارخوری" autoComplete="off" required />
              <button type="submit">جست‌وجو</button>
            </div>
          </form>
          <section className="fh-search-results" aria-live="polite" aria-label="نتایج جست‌وجو">
            {!query ? <div className="fh-search-prompt"><span className="fh-search-prompt__line" aria-hidden="true" /><p>برای آغاز، نام یک کالا یا دسته‌بندی را وارد کنید.</p></div> : <CatalogResults rows={result.data || []} isLoading={result.isLoading} error={result.error} retry={result.retry} emptyTitle="نتیجه‌ای پیدا نشد" emptyBody="املای واژه را بررسی کنید یا عبارت کوتاه‌تری بنویسید." />}
          </section>
        </div>
      </main>
    </>
  );
}
