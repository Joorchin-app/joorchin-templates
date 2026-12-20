import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Leaf } from 'lucide-react';
import { SeoHead } from '@/seo/SeoHead';
import { BreadcrumbSeo } from '@/seo/EntitySeo';
import { image } from '@/lib/images';
import Reveal from '@/components/Reveal';
import { Emblem } from '@/components/Emblem';
import {
  aboutCopy as t,
  galleryItems,
  ritualCopy,
  seo,
  story,
} from '@/content/salon';

const stripKeys = ['tea', 'lounge', 'products'];

export default function About() {
  return (
    <>
      <SeoHead title={seo.about.title} description={seo.about.description} />
      <BreadcrumbSeo trail={[{ name: 'خانه', url: '/' }, { name: 'درباره ما' }]} />

      <section className="page-hero wrap">
        <p className="eyebrow">
          <span className="little-line" aria-hidden="true" />
          {t.label}
        </p>
        <h1>{t.title}</h1>
        <p className="page-hero-intro">{t.lead}</p>
        <Emblem className="page-hero-emblem" />
      </section>

      <section className="story-section about-story">
        <div className="wrap story-grid">
          <Reveal className="story-visual">
            <img src={image('entrance')} alt={story.alt} loading="lazy" width="900" height="900" />
            <div className="story-stat">
              <span>
                {story.stat}
                <small>+</small>
              </span>
              <p>{story.statLabel}</p>
              <Emblem />
            </div>
          </Reveal>
          <Reveal className="story-copy" delay={120}>
            <p className="eyebrow">{story.label}</p>
            <h2 className="preserve-lines">{story.title}</h2>
            <p>{t.body}</p>
            <div className="story-values">
              {story.values.map((value) => {
                const Icon = value.icon === 'heart' ? Heart : Leaf;
                return (
                  <div key={value.title}>
                    <Icon size={23} strokeWidth={1.2} aria-hidden="true" />
                    <span>
                      <strong>{value.title}</strong>
                      <small>{value.text}</small>
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section ritual-section wrap">
        <Reveal className="center-heading">
          <p className="eyebrow">{t.ritualLabel}</p>
          <h2>{t.ritualTitle}</h2>
        </Reveal>
        <div className="ritual-grid">
          {ritualCopy.rituals.map((ritual, index) => (
            <Reveal as="div" className="ritual" delay={index * 120} key={ritual.n}>
              <div className="ritual-top">
                <span>{ritual.n}</span>
                <span className="ritual-dash" aria-hidden="true" />
              </div>
              <h3>{ritual.title}</h3>
              <p>{ritual.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section about-strip wrap" aria-label="لحظه‌های استودیو">
        <div className="about-strip-grid">
          {stripKeys.map((key, index) => {
            const item = galleryItems.find((entry) => entry.key === key);
            return (
              <Reveal as="figure" className={`about-strip-item strip-${index}`} delay={index * 110} key={key}>
                <img src={image(key)} alt={item ? item.alt : t.stripAlt[index]} loading="lazy" width="800" height="600" />
                <figcaption>{t.stripAlt[index]}</figcaption>
              </Reveal>
            );
          })}
        </div>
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
