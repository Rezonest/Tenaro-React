import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import WorldMap from '../components/WorldMap';
import ExportStrip from '../components/ExportStrip';
import CaseStudies from '../components/CaseStudies';
import LogoMarquee from '../components/LogoMarquee';
import { CtaBand, IconBadge, SectionHead } from '../components/ui';
import {
  ArrowRight,
  ClipboardCheck,
  Compass,
  Factory,
  Globe,
  HardHat,
  Landmark,
  Layers,
  Package,
  ShieldCheck,
  Target,
  Users,
  Wrench,
  Zap,
} from '../components/Icons';
import { img, publicUrl } from '../data/site';
import { Rich, useT } from '../i18n';

// Text lives in src/i18n/<lang>.js; each entry's `id` builds its translation keys.

// Client photos, one per vertical (800 px copies of the pictures on the Products and Solutions page).
// `pos` moves the crop focus where the subject is off-centre.
const cap = (name) => publicUrl(`/images/capabilities/${name}-card.jpg`);
const CAPABILITIES = [
  { id: 'eng', image: cap('01-engineering-bim'), icon: Compass },
  { id: 'mfg', image: cap('02-heavy-manufacturing'), icon: Factory },
  { id: 'epc', image: cap('03-turnkey-epc-energy'), icon: Layers },
  { id: 'civil', image: cap('04-civil-erection'), pos: '50% 85%', icon: HardHat },
  { id: 'revamp', image: cap('05-revamping-retrofits'), icon: Wrench },
  { id: 'ops', image: cap('06-operations-maintenance'), icon: Zap },
  { id: 'sourcing', image: cap('07-sourcing-logistics'), pos: '50% 10%', icon: Package },
  { id: 'qa', image: cap('08-quality-ndt'), icon: ClipboardCheck },
  { id: 'staffing', image: cap('09-industrial-staffing'), pos: '50% 78%', icon: Users },
];

// Real photos (no AI images). Sources and licences: src/data/photoCredits.js (shown on the Disclaimer page).
// `pos` moves the crop focus where the subject is off-centre.
const SECTORS = [
  { id: 'thermal', image: publicUrl('/images/sectors/thermal-power.jpg') },
  { id: 'wte', image: publicUrl('/images/sectors/waste-to-energy.jpg') },
  { id: 'sugar', image: publicUrl('/images/sectors/sugar-ethanol.jpg') },
  { id: 'chem', image: publicUrl('/images/sectors/chemicals.jpg') },
  { id: 'heavy', image: publicUrl('/images/sectors/heavy-engineering.jpg') },
  { id: 'apc', image: publicUrl('/images/sectors/air-pollution-control.jpg') },
  { id: 'water', image: publicUrl('/images/sectors/water-wastewater.jpg') },
  { id: 'nuclear', image: publicUrl('/images/sectors/nuclear-defense.jpg'), pos: '30% 50%' },
];

const WHY = [
  { id: 'agility', icon: Zap },
  { id: 'legacy', icon: Landmark },
  { id: 'precision', icon: Target },
];

// "Why international clients choose Tenaro"
const INTL_WHY = [
  { id: 'heritage', icon: Landmark },
  { id: 'compliance', icon: ShieldCheck },
];

const FACTS = [
  { id: 'est', icon: Landmark },
  { id: 'reach', icon: Globe, single: true },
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
          <Reveal as="h1" effect="up" delay={80}>
            <Rich k="home.hero.title" />
          </Reveal>
          <Reveal as="p" effect="up" delay={160} className="home-hero__lead">
            {t('home.hero.lead')}
          </Reveal>
          <Reveal effect="up" delay={240} className="home-hero__ctas">
            <Link to="/products-solutions" className="btn btn--light">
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
      </section>

      {/* Key facts: just below the opening screen */}
      <div className="home-hero__facts">
        <div className="container">
        <ul className="facts">
          {FACTS.map((f) => (
            <li key={f.id}>
              <f.icon size={26} />
              <span>
                <strong>{t(`home.facts.${f.id}.title`)}</strong>
                {!f.single && <span>{t(`home.facts.${f.id}.text`)}</span>}
              </span>
            </li>
          ))}
        </ul>
        </div>
      </div>

      <LogoMarquee />

      <section className="section">
        <div className="container intro">
          <Reveal effect="left">
            <SectionHead title={t('home.intro.title')} className="section-head--tight" />
            <p className="intro__statement">
              <Rich k="home.intro.statement" />
            </p>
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
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker={t('home.caps.kicker')} title={t('home.caps.title')} lead={t('home.caps.lead')} />
          <div className="caps">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.id} effect="up" delay={(i % 3) * 90} as={Link} to={`/products-solutions#vertical-${String(i + 1).padStart(2, '0')}`} className="cap-card">
                <figure className="cap-card__img">
                  <img src={c.image} alt="" loading="lazy" style={c.pos ? { objectPosition: c.pos } : undefined} />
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
              <Reveal key={s.id} as="article" effect="up" delay={(i % 4) * 90} className="sector-tile">
                <img src={s.image} alt="" loading="lazy" style={s.pos ? { objectPosition: s.pos } : undefined} />
                <h3>{t(`home.sectors.${s.id}.title`)}</h3>
                <p>{t(`home.sectors.${s.id}.text`)}</p>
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
          <SectionHead
            className="section-head--wide"
            kicker={t('home.intlWhy.kicker')}
            title={<span id="intl-why-title">{t('home.intlWhy.title')}</span>}
          />
          <ul className="intl-why intl-why--two">
            {INTL_WHY.map((w, i) => (
              <Reveal as="li" key={w.id} effect="up" delay={i * 80} className="intl-why__item">
                <IconBadge icon={w.icon} />
                <h3>{t(`home.intlWhy.${w.id}.title`)}</h3>
                <p>{t(`home.intlWhy.${w.id}.text`)}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal effect="up" className="cert-strip cert-strip--compact">
            <div>
              <h2>{t('home.creds.title')}</h2>
              <p>{t('home.creds.text')}</p>
            </div>
            <Link to="/certifications" className="text-link">
              {t('home.creds.link')} <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
