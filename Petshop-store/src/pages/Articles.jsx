import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { breadcrumbJsonLd } from "@/seo/jsonld";
import { SiteShell } from "@/components/petcare/SiteShell";
import { MagazineIndex } from "@/components/petcare/MagazineIndex";
import { MAGAZINE, ROUTES } from "@/content/petcare";

/** `/articles` — مجله سلامت (magazine index). */
export default function Articles() {
  return (
    <SiteShell>
      {() => (
        <>
          <SeoHead title={`${MAGAZINE.title} | پتی‌پا`} description={MAGAZINE.description} />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "خانه", url: ROUTES.home },
              { name: "مجله سلامت", url: ROUTES.articles },
            ])}
          />
          <main id="main">
            <MagazineIndex />
          </main>
        </>
      )}
    </SiteShell>
  );
}
