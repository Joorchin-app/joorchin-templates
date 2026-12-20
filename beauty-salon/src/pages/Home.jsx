import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  Flower2,
  Heart,
  Leaf,
  MapPin,
  Scissors,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SeoHead } from '@/seo/SeoHead';
import { JsonLd, faqJsonLd, organizationJsonLd } from '@/seo/EntitySeo';
import { image } from '@/lib/images';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import ReviewCarousel from '@/components/ReviewCarousel';
import GalleryGrid from '@/components/GalleryGrid';
import { Emblem } from '@/components/Emblem';
import {
  artists,
  faqCopy,
  faqs,
  galleryCopy,
  galleryItems,
  hero,
  money,
  promises,
  ritualCopy,
  serviceCards,
  serviceCopy,
  seo,
  site,
  story,
  teamCopy,
  visit,
} from '@/content/salon';

const promiseIcons = [Scissors, Leaf, Heart, Sparkles];
const ritualIcons = [Flower2, Sparkles, Heart];

export default function Home() {
  return (
    <>
      <SeoHead title={seo.home.title} description={seo.home.description} />
      <JsonLd data={organizationJsonLd({ name: site.name, url: '/' })} />
      <JsonLd data={faqJsonLd(faqs)} />

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="little-line" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1>
            {hero.lines[0]}
            <br />
            {hero.lines[1]}
            <br />
            <em>{hero.lines[2]}</em>
            <span className="hero-sparkle" aria-hidden="true">
              ✧
            </span>
          </h1>
          <p className="hero-intro">{hero.intro}</p>
          <div className="hero-buttons">
            <Link className="button" to="/booking">
              {hero.cta}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="text-link" to="/services">
              {hero.secondary}
              <ArrowLeft size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-social-proof">
            <div className="mini-avatars" aria-hidden="true">
              <img src={image('hair')} alt="" width="62" height="62" />
              <img src={image('skin')} alt="" width="62" height="62" />
              <span>♡</span>
            </div>
            <div>
              <div className="tiny-stars" aria-label="۵ ستاره">
                ★★★★★
              </div>
              <p>{site.loved}</p>
              <small>{site.rating}</small>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <img src={image('studio')} alt={hero.alt} fetchPriority="high" width="1360" height="760" />
            <div className="photo-shade" aria-hidden="true" />
            <div className="photo-caption">
              <span>{site.city}</span>
              <span>{site.est}</span>
            </div>
          </div>
          <div className="hero-seal" aria-hidden="true">
            <Emblem />
            <span>{hero.seal}</span>
          </div>
          <div className="floating-note">
            <div className="note-icon">
              <Flower2 size={27} strokeWidth={1} aria-hidden="true" />
            </div>
            <div>
              <small>{hero.floatingSmall}</small>
              <p>{hero.floating}</p>
            </div>
          </div>
          <span className="hero-side-text" aria-hidden="true">
            {site.since}
          </span>
        </div>
        <a className="scroll-cue" href="#services">
          <span aria-hidden="true">↓</span>
          {hero.scroll}
        </a>
      </section>

      <div className="promise-band">
        <div className="wrap promise-inner">
          {promises.map((promise, index) => {
            const Icon = promiseIcons[index];
            return (
              <div key={promise}>
                <Icon size={19} strokeWidth={1.3} aria-hidden="true" />
                <span>{promise}</span>
                <span className="promise-star" aria-hidden="true">
                  ✧
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <section className="section services wrap" id="services">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">{serviceCopy.label}</p>
            <h2>{serviceCopy.title}</h2>
            <p className="section-intro">{serviceCopy.intro}</p>
          </div>
          <Link className="text-link" to="/services">
            {serviceCopy.all}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="service-grid">
          {serviceCards.map((card, index) => (
            <Reveal as="article" className="service-card" delay={index * 110} key={card.key}>
              <Link className="service-image" to="/services" aria-label={`${serviceCopy.view}: ${card.name}`}>
                <img src={image(card.key)} alt={card.alt} loading="lazy" width="800" height="533" />
                <span className="service-number" aria-hidden="true">
                  ۰{index + 1}
                </span>
                <span className="image-arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
              <div className="service-card-body">
                <p className="micro-label">{card.tag}</p>
                <h3>{card.name}</h3>
                <p>{card.desc}</p>
                <Link className="service-price" to={`/booking?treatment=${encodeURIComponent('مشاوره')}`}>
                  <span>
                    {serviceCopy.from} {money(card.from)} {serviceCopy.toman}
                  </span>
                  <ArrowLeft size={17} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="story-section" id="story">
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
            <p>{story.text}</p>
            <p>{story.text2}</p>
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
            <Link className="text-link" to="/about">
              {story.link}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section ritual-section wrap">
        <Reveal className="center-heading">
          <p className="eyebrow">{ritualCopy.label}</p>
          <h2>{ritualCopy.title}</h2>
        </Reveal>
        <div className="ritual-grid">
          {ritualCopy.rituals.map((ritual, index) => {
            const Icon = ritualIcons[index];
            return (
              <Reveal as="div" className="ritual" delay={index * 120} key={ritual.n}>
                <div className="ritual-top">
                  <span>{ritual.n}</span>
                  <Icon size={31} strokeWidth={1} aria-hidden="true" />
                  <span className="ritual-dash" aria-hidden="true" />
                </div>
                <h3>{ritual.title}</h3>
                <p>{ritual.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="artists-section" id="artists">
        <div className="section wrap">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">{teamCopy.label}</p>
              <h2>{teamCopy.title}</h2>
            </div>
            <p className="section-intro">{teamCopy.intro}</p>
          </Reveal>
          <div className="artist-grid">
            <ArtistsPreview />
          </div>
        </div>
      </section>

      <section className="section gallery-section wrap" id="gallery">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">{galleryCopy.label}</p>
            <h2>{galleryCopy.title}</h2>
          </div>
          <Link className="text-link" to="/gallery">
            {galleryCopy.sub}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={100}>
          <GalleryGrid items={galleryItems.slice(0, 4)} variant="home" />
        </Reveal>
      </section>

      <section className="reviews-section" id="kind-words">
        <Reveal as="div" className="wrap">
          <ReviewCarousel />
        </Reveal>
      </section>

      <section className="section faq-section wrap">
        <Reveal>
          <p className="eyebrow">{faqCopy.label}</p>
          <h2>{faqCopy.title}</h2>
          <Emblem className="faq-flower" />
        </Reveal>
        <Reveal delay={100}>
          <Faq items={faqs} />
        </Reveal>
      </section>

      <section className="visit-section" id="visit">
        <Reveal as="div" className="wrap visit-inner">
          <div>
            <p className="eyebrow">{visit.label}</p>
            <h2 className="preserve-lines">{visit.title}</h2>
            <p>{visit.text}</p>
            <Link className="button button-light" to="/booking">
              {visit.cta}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="visit-info">
            <Emblem />
            <div className="visit-info-row">
              <MapPin size={20} strokeWidth={1.3} aria-hidden="true" />
              <div>
                <h3>{visit.addressLabel}</h3>
                <p className="preserve-lines">{visit.address}</p>
              </div>
            </div>
            <div className="visit-info-row">
              <Clock3 size={20} strokeWidth={1.3} aria-hidden="true" />
              <div>
                <h3>{visit.hoursLabel}</h3>
                <p className="preserve-lines">{visit.hours}</p>
              </div>
            </div>
            <div className="visit-info-row">
              <ShieldCheck size={20} strokeWidth={1.3} aria-hidden="true" />
              <div>
                <h3>{visit.contactLabel}</h3>
                <p>{visit.contact}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function ArtistsPreview() {
  return (
    <>
      {artists.map((member, index) => (
        <Reveal as="article" className="artist-card" delay={index * 110} key={member.id}>
          <div className={`artist-mark mark-${member.mark}`}>
            <span>{member.initial}</span>
            <Emblem />
          </div>
          <p className="micro-label">{member.role}</p>
          <h3>{member.name}</h3>
          <p>{member.note}</p>
          <Link className="text-link" to={`/booking?artist=${encodeURIComponent(member.name)}`}>
            {teamCopy.with} {member.name.split(' ')[0]}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      ))}
    </>
  );
}

