import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { organizationJsonLd } from "@/seo/jsonld";
import { SiteShell } from "@/components/petcare/SiteShell";
import { AboutPage } from "@/components/petcare/AboutPage";
import { ABOUT, BRAND } from "@/content/petcare";

/** `/about` — درباره ما. */
export default function About() {
  return (
    <SiteShell>
      {() => (
        <>
          <SeoHead title={`${ABOUT.title} | ${BRAND.name}`} description={ABOUT.description} />
          <JsonLd data={organizationJsonLd({ name: BRAND.name, url: "/" })} />
          <main id="main">
            <AboutPage />
          </main>
        </>
      )}
    </SiteShell>
  );
}
