import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import WorldMap from '../components/WorldMap';
import ExportStrip from '../components/ExportStrip';
import CaseStudies from '../components/CaseStudies';
import LogoMarquee from '../components/LogoMarquee';
import { CtaBand, IconBadge, SectionHead } from '../components/ui';
import {
  ArrowRight,
  Award,
  Coins,
  Factory,
  Flame,
  Globe,
  HardHat,
  Landmark,
  Layers,
  Package,
  Scale,
  ShieldCheck,
  Sun,
  Target,
  Users,
  Wrench,
  Zap,
} from '../components/Icons';
import { COMPANY, CERTIFICATIONS, img } from '../data/site';
import { Rich, useT } from '../i18n';

// Text lives in src/i18n/<lang>.js; each entry's `id` builds its translation keys.

const CAPABILITIES = [
  { id: 'epc', image: img('2026/04/small.png'), icon: Layers },
  { id: 'engineering', image: img('2026/04/3.png'), icon: Wrench },
  { id: 'procurement', image: img('2026/04/2.png'), icon: Package },
  { id: 'construction', image: img('2026/04/3-1.png'), icon: HardHat },
  { id: 'trade', image: img('2026/04/1-1.png'), icon: Scale },
];

const SECTORS = [
  { id: 'energy', image: img('2026/04/solar.png'), icon: Sun },
  { id: 'oilGas', image: img('2026/04/Untitled-design-15.png'), icon: Flame },
  { id: 'process', image: img('2026/04/process.png'), icon: Factory },
];
const SECTOR_ITEMS = [1, 2, 3, 4];

const WHY = [
  { id: 'agility', icon: Zap },
  { id: 'legacy', icon: Landmark },
  { id: 'precision', icon: Target },
];

// "Why international clients choose Tenaro": every line is taken from existing site copy.
const INTL_WHY = [
  { id: 'heritage', icon: Landmark },
  { id: 'iso', icon: ShieldCheck },
  { id: 'lean', icon: Zap },
  { id: 'sourcing', icon: Coins },
];

const FACTS = [
  { id: 'est', icon: Landmark },
  { id: 'iso', icon: ShieldCheck },
  { id: 'reach', icon: Globe },
  { id: 'partners', icon: Users },
];

export default function Home() {
  const { t } = useT();
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__media" aria-hidden="true">
          <img src={img('2026/04/Hero.png')} alt="" fetchPriority="high" />
        </div>
        <div className="home-hero__grid" aria-hidden="true" />

        <div className="container home-hero__inner">
          <Reveal as="p" effect="up" className="home-hero__name">
            <i aria-hidden="true" /> {COMPANY.name}
          </Reveal>
          <Reveal as="h1" effect="up" delay={80}>
            <Rich k="home.hero.title" />
          </Reveal>
          <Reveal as="p" effect="up" delay={160} className="home-hero__lead">
            {t('home.hero.lead')}
          </Reveal>
          <Reveal effect="up" delay={240} className="home-hero__ctas">
            <Link to="/services" className="btn btn--light">
              {t('home.hero.ctaCapabilities')} <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn--ghost-light">
              {t('common.submitEnquiry')}
            </Link>
            <Link to="/our-global-presence" className="btn btn--ghost-light">
              {t('about.globalPresence')}
            </Link>
          </Reveal>
        </div>

        <div className="home-hero__facts">
          <div className="container">
          <ul className="facts">
            {FACTS.map((f) => (
              <li key={f.id}>
                <f.icon size={26} />
                <span>
                  <strong>{t(`home.facts.${f.id}.title`)}</strong>
                  <span>{t(`home.facts.${f.id}.text`)}</span>
                </span>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      <LogoMarquee />

      <section className="section">
        <div className="container intro">
          <Reveal effect="left">
            <SectionHead kicker={t('home.intro.kicker')} title={t('home.intro.title')} className="section-head--tight" />
            <p className="intro__statement">
              <Rich k="home.intro.statement" />
            </p>
            <p className="lead">{t('home.intro.lead')}</p>
            <div className="intro__links">
              <Link to="/company-profile" className="text-link">
                {t('home.intro.linkProfile')} <ArrowRight size={18} />
              </Link>
              <Link to="/our-legacy" className="text-link">
                {t('home.intro.linkLegacy')} <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
          <Reveal effect="right" className="intro__media">
            <img src={img('2026/04/ab-1.png')} alt={t('home.intro.imageAlt')} loading="lazy" />
            <div className="intro__badge">
              <IconBadge icon={Award} tone="solid" />
              <span>
                <strong>{t('home.intro.badgeTitle')}</strong>
                <span>{t('home.intro.badgeText')}</span>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker={t('home.caps.kicker')} title={t('home.caps.title')} lead={t('home.caps.lead')} />
          <div className="caps">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.id} effect="up" delay={(i % 3) * 90} as={Link} to="/services" className="cap-card">
                <figure className="cap-card__img">
                  <img src={c.image} alt="" loading="lazy" />
                </figure>
                <span className="cap-card__icon">
                  <IconBadge icon={c.icon} tone="solid" />
                </span>
                <div className="cap-card__body">
                  <h3>{t(`home.caps.${c.id}.title`)}</h3>
                  <p>{t(`home.caps.${c.id}.text`)}</p>
                  <span className="cap-card__more">
                    {t('common.learnMore')} <ArrowRight size={16} />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="presence" id="global-presence">
        <div className="container">
          <div className="presence__head">
            <SectionHead light kicker={t('home.presence.kicker')} title={t('home.presence.title')} />
            <Reveal as="p" effect="up" className="presence__note">
              <Rich k="home.presence.note" />
            </Reveal>
          </div>
          <WorldMap />
          <ExportStrip />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead kicker={t('home.sectors.kicker')} title={t('home.sectors.title')} lead={t('home.sectors.lead')} />
          <div className="sectors">
            {SECTORS.map((s, i) => (
              <Reveal key={s.id} effect="up" delay={i * 100} as={Link} to="/products-solutions" className="sector-tile">
                <img src={s.image} alt="" loading="lazy" />
                <IconBadge icon={s.icon} tone="glass" />
                <h3>{t(`home.sectors.${s.id}.title`)}</h3>
                <p>{t(`home.sectors.${s.id}.text`)}</p>
                <ul>
                  {SECTOR_ITEMS.map((n) => (
                    <li key={n}>{t(`home.sectors.${s.id}.item${n}`)}</li>
                  ))}
                </ul>
                <span className="cap-card__more">
                  {t('home.sectors.viewSolutions')} <ArrowRight size={16} />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CaseStudies limit={3} />

      <section className="section section--soft why">
        <div className="container why__layout">
          <div className="why__sticky">
            <SectionHead kicker={t('home.why.kicker')} title={t('home.why.title')} className="section-head--tight" />
            <Reveal as="p" effect="up" className="lead">
              {t('home.why.lead')}
            </Reveal>
            <Reveal effect="up">
              <img src={img('2026/04/i3.png')} alt={t('home.why.imageAlt')} loading="lazy" />
            </Reveal>
          </div>
          <div className="why__list">
            {WHY.map((w, i) => (
              <Reveal key={w.id} effect="up" delay={i * 90} className="why-card">
                <IconBadge icon={w.icon} />
                <div>
                  <h3>{t(`home.why.${w.id}.title`)}</h3>
                  <p>{t(`home.why.${w.id}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" style={{ paddingTop: 0 }} aria-labelledby="intl-why-title">
        <div className="container">
          <SectionHead kicker={t('home.intlWhy.kicker')} title={<span id="intl-why-title">{t('home.intlWhy.title')}</span>} />
          <ul className="intl-why">
            {INTL_WHY.map((w, i) => (
              <Reveal as="li" key={w.id} effect="up" delay={i * 80} className="intl-why__item">
                <IconBadge icon={w.icon} />
                <h3>{t(`home.intlWhy.${w.id}.title`)}</h3>
                <p>{t(`home.intlWhy.${w.id}.text`)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--soft" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal effect="up" className="cert-strip">
            <div>
              <h2>{t('home.creds.title')}</h2>
              <p>{t('home.creds.text')}</p>
              <Link to="/certifications" className="text-link">
                {t('home.creds.link')} <ArrowRight size={18} />
              </Link>
            </div>
            <ul className="cert-strip__list">
              {CERTIFICATIONS.map((c) => (
                <li key={c.code}>
                  <ShieldCheck size={26} />
                  <strong>{c.code}</strong>
                  <span>{t(c.nameKey)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
