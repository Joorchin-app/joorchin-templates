import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SeoHead } from '@/seo/SeoHead';
import { BreadcrumbSeo } from '@/seo/EntitySeo';
import Reveal from '@/components/Reveal';
import TreatmentMenu from '@/components/TreatmentMenu';
import { Emblem } from '@/components/Emblem';
import { menuCopy as t, seo } from '@/content/salon';

export default function Services() {
  return (
    <>
      <SeoHead title={seo.services.title} description={seo.services.description} />
      <BreadcrumbSeo trail={[{ name: 'خانه', url: '/' }, { name: 'خدمات' }]} />

      <section className="page-hero wrap">
        <p className="eyebrow">
          <span className="little-line" aria-hidden="true" />
          {t.label}
        </p>
        <h1>{t.title}</h1>
        <p className="page-hero-intro">{t.desc}</p>
        <Emblem className="page-hero-emblem" />
      </section>

      <section className="section wrap services-menu-section">
        <Reveal>
          <TreatmentMenu />
        </Reveal>
        <Reveal className="menu-note" delay={80}>
          <Sparkles size={16} aria-hidden="true" />
          <p>{t.note}</p>
        </Reveal>
      </section>

      <section className="cta-band">
        <Reveal as="div" className="wrap cta-band-inner">
          <div>
            <p className="eyebrow">{t.ctaLabel}</p>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
          </div>
          <Link className="button button-light" to="/booking">
            {t.cta}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
