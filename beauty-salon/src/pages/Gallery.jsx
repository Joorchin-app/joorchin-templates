import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '@/seo/SeoHead';
import { BreadcrumbSeo } from '@/seo/EntitySeo';
import Reveal from '@/components/Reveal';
import GalleryGrid from '@/components/GalleryGrid';
import { galleryCopy as t, galleryItems, seo, site } from '@/content/salon';

export default function Gallery() {
  return (
    <>
      <SeoHead title={seo.gallery.title} description={seo.gallery.description} />
      <BreadcrumbSeo trail={[{ name: 'خانه', url: '/' }, { name: 'گالری' }]} />

      <section className="page-hero wrap">
        <p className="eyebrow">
          <span className="little-line" aria-hidden="true" />
          {t.label}
        </p>
        <h1>{t.title}</h1>
        <p className="page-hero-intro">{t.sub}</p>
      </section>

      <section className="section wrap">
        <Reveal>
          <GalleryGrid items={galleryItems} variant="page" />
        </Reveal>
      </section>

      <section className="cta-band">
        <Reveal as="div" className="wrap cta-band-inner">
          <div>
            <p className="eyebrow">{site.wordmark}، همین حالا</p>
            <h2>لحظه زیبای خودت را بساز.</h2>
            <p>از میان همین لحظه‌ها، یکی مال تو می‌شود. کافی است درخواستت را بفرستی.</p>
          </div>
          <Link className="button button-light" to="/booking">
            رزرو وقت
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
