import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Scissors, Sparkles } from 'lucide-react';
import { SeoHead } from '@/seo/SeoHead';
import { BreadcrumbSeo } from '@/seo/EntitySeo';
import Reveal from '@/components/Reveal';
import { Emblem } from '@/components/Emblem';
import { artists, seo, teamCopy as t } from '@/content/salon';

const values = [
  { icon: Heart, title: 'گوش دادن', text: 'هر آیین با شنیدن خواسته شما شروع می‌شود.' },
  { icon: Scissors, title: 'دقت', text: 'جزئیات کوچک، همان چیزی است که زیبایی ره می‌سازد.' },
  { icon: Sparkles, title: 'آرامش', text: 'بدون عجله؛ زمان شما برای ما مهم است.' },
];

export default function Team() {
  return (
    <>
      <SeoHead title={seo.team.title} description={seo.team.description} />
      <BreadcrumbSeo trail={[{ name: 'خانه', url: '/' }, { name: 'هنرمندان' }]} />

      <section className="page-hero wrap">
        <p className="eyebrow">
          <span className="little-line" aria-hidden="true" />
          {t.label}
        </p>
        <h1>{t.title}</h1>
        <p className="page-hero-intro">{t.intro}</p>
        <Emblem className="page-hero-emblem" />
      </section>

      <section className="section wrap">
        <div className="artist-grid team-grid">
          {artists.map((member, index) => (
            <Reveal as="article" className="artist-card" delay={index * 110} key={member.id}>
              <div className={`artist-mark mark-${member.mark}`}>
                <span>{member.initial}</span>
                <Emblem />
              </div>
              <p className="micro-label">{member.role}</p>
              <h2 className="artist-name">{member.name}</h2>
              <p>{member.note}</p>
              <Link className="text-link" to={`/booking?artist=${encodeURIComponent(member.name)}`}>
                {t.with} {member.name.split(' ')[0]}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section values-band">
        <div className="wrap values-grid">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal as="div" className="value-item" delay={index * 100} key={value.title}>
                <Icon size={24} strokeWidth={1.2} aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.text}</p>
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
