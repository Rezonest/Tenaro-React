import { Link } from 'react-router-dom';
import { CASE_STUDIES } from '../data/international';
import { useT } from '../i18n';
import { ArrowRight } from './Icons';
import Reveal from './Reveal';
import { SectionHead } from './ui';

// Project reference cards. CaseStudies renders nothing while CASE_STUDIES is empty;
// CaseCard is shared with the /projects page.

/** 'ZM' -> 🇿🇲 (regional indicator symbols). Some systems, e.g. Windows, show the two letters instead. */
const flagEmoji = (code = '') =>
  /^[A-Za-z]{2}$/.test(code)
    ? String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
    : '';

export function CaseCard({ item, delay = 0 }) {
  const { t } = useT();
  return (
    <Reveal as="article" effect="up" delay={delay} className="case-card">
      {item.image && (
        <figure className="case-card__img">
          <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" />
        </figure>
      )}
      <div className="case-card__body">
        <p className="case-card__meta">
          <span className="case-card__flag" aria-hidden="true">
            {flagEmoji(item.countryCode)}
          </span>
          <span>{item.country}</span>
          <span className="case-card__sector">{t(`home.sectors.${item.sector}.title`)}</span>
        </p>
        <h3>{item.clientType}</h3>
        <dl className="case-card__facts">
          <dt>{t('cases.scope')}</dt>
          <dd>{item.scope}</dd>
          <dt>{t('cases.outcome')}</dt>
          <dd>{item.outcome}</dd>
        </dl>
      </div>
    </Reveal>
  );
}

export default function CaseStudies({ limit = 3 }) {
  const { t } = useT();
  const items = CASE_STUDIES.slice(0, limit);
  if (!items.length) return null;

  return (
    <section className="section section--soft" aria-labelledby="cases-title">
      <div className="container">
        <SectionHead kicker={t('cases.kicker')} title={<span id="cases-title">{t('cases.title')}</span>} lead={t('cases.lead')} />
        <div className="cases">
          {items.map((c, i) => (
            <CaseCard key={`${c.countryCode}-${i}`} item={c} delay={i * 90} />
          ))}
        </div>
        <p className="cases__more">
          <Link to="/projects" className="text-link">
            {t('cases.viewAll')} <ArrowRight size={18} />
          </Link>
        </p>
      </div>
    </section>
  );
}
