import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { ArrowRight, ChevronRight, Download } from './Icons';
import { useT } from '../i18n';

// Inner-page banner: breadcrumb, title and a short lead over a darkened photo.
// `above` (optional) is shown between the breadcrumb and the title, e.g. a logo lock-up.
// imagePosition (optional): which part of the photo to keep in view, as a CSS background-position.
export function PageHero({ title, lead, image, imagePosition, crumbs = [], children, above, compact = false }) {
  const { t } = useT();
  return (
    <section
      className={`page-hero ${compact ? 'page-hero--compact' : ''}`}
      style={image ? { '--hero-img': `url("${image}")`, ...(imagePosition && { '--hero-pos': imagePosition }) } : undefined}
    >
      <div className="container page-hero__inner">
        <nav className="crumbs" aria-label={t('common.breadcrumb')}>
          <Link to="/">{t('nav.home')}</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="crumbs__item">
              <ChevronRight size={14} />
              {c.to ? (
                <Link to={c.to}>{c.label}</Link>
              ) : c.plain ? (
                <span>{c.label}</span>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        {above}
        <Reveal as="h1" effect="up" className="page-hero__title">
          {title}
        </Reveal>
        {lead && (
          <Reveal as="p" effect="up" delay={80} className="page-hero__lead">
            {lead}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

// Section heading with an optional short lead paragraph.
export function SectionHead({ title, lead, kicker, align = 'left', light = false, className = '' }) {
  return (
    <Reveal
      effect="up"
      className={`section-head section-head--${align} ${light ? 'section-head--light' : ''} ${className}`.trim()}
    >
      {kicker && <p className="section-head__kicker">{kicker}</p>}
      <h2 className="section-head__title">{title}</h2>
      {lead && <p className="section-head__lead">{lead}</p>}
    </Reveal>
  );
}

// Closing call-to-action band used at the foot of most pages.
// Without props it shows the translated default copy; pages may still pass their own text.
export function CtaBand({ title, text, primary }) {
  const { t } = useT();
  title ??= t('cta.title');
  text ??= t('cta.text');
  primary ??= { label: t('common.submitEnquiry'), to: '/contact' };
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <Reveal effect="left" className="cta-band__text">
          <h2>{title}</h2>
          <p>{text}</p>
        </Reveal>
        <Reveal effect="right" className="cta-band__actions">
          {primary.href ? (
            <a href={primary.href} className="btn btn--light">
              {primary.label} <ArrowRight size={18} />
            </a>
          ) : (
            <Link to={primary.to} className="btn btn--light">
              {primary.label} <ArrowRight size={18} />
            </Link>
          )}
          <Link to="/contact#downloads" className="btn btn--ghost-light">
            <Download size={18} /> {t('common.downloadBrochure')}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Checklist({ items, light = false }) {
  return (
    <ul className={`checklist ${light ? 'checklist--light' : ''}`}>
      {items.map((i) => (
        <li key={i}>
          <span className="checklist__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function IconBadge({ icon: Icon, tone = 'blue', size = 24 }) {
  return (
    <span className={`icon-badge icon-badge--${tone}`} aria-hidden="true">
      <Icon size={size} />
    </span>
  );
}
