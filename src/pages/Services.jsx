import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import { Checklist, CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { Coins, Globe, HardHat, Layers, Scale, Search, ShieldCheck, Truck, Wrench, Package } from '../components/Icons';
import { img } from '../data/site';
import { STANDARDS } from '../data/international';
import { RichText, useT } from '../i18n';

// "Standards & codes we work to" chips; renders nothing while STANDARDS is empty.
function StandardsList() {
  const { t } = useT();
  if (!STANDARDS.length) return null;
  return (
    <section className="section section--soft">
      <div className="container">
        <SectionHead kicker={t('standards.kicker')} title={t('standards.title')} lead={t('standards.lead')} />
        <ul className="std-chips">
          {STANDARDS.map((s) => (
            <li key={s.code} title={s.scopeKey ? t(s.scopeKey) : undefined}>
              {s.basis === 'certified' && <ShieldCheck size={16} />}
              <strong>{s.code}</strong>
              {s.issuer && <span>{s.issuer}</span>}
              {s.basis === 'certified' && <span className="visually-hidden">{t('standards.certified')}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Text: services.items and services.cards in src/i18n/pages, in the same order as here.
const CARD_ICONS = [Search, Truck, Globe, Coins];

const SERVICES = [
  { id: 'turnkey-epc', icon: Layers, image: img('2026/04/Untitled-design-15.png') },
  // Engineering drawings photo: CC0 / public domain, via rawpixel.com/image/5946602 (no attribution required)
  { id: 'engineering', icon: Wrench, image: img('value-engineering-blueprint.webp') },
  { id: 'sourcing', icon: Package, image: img('2026/04/2.png'), cards: true },
  { id: 'construction', icon: HardHat, image: img('2026/04/3-1.png') },
  { id: 'trade', icon: Scale, image: img('2026/04/serv-5-1.png') },
];

export default function Services() {
  const { t, page } = useT();
  const c = page('services');
  const services = SERVICES.map((s, i) => ({ ...s, ...c.items[i] }));
  const [active, setActive] = useState(SERVICES[0].id);

  // Highlight the service currently in view in the sticky sub-navigation
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SERVICES.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        image={img('2026/04/serv-5-1.png')}
        crumbs={[{ label: t('nav.services') }]}
      />

      <nav className="svc-nav" aria-label={t('nav.services')}>
        <div className="container svc-nav__inner">
          {services.map((s) => (
            <button key={s.id} type="button" className={active === s.id ? 'is-active' : ''} onClick={() => go(s.id)}>
              <s.icon size={16} /> {s.nav}
            </button>
          ))}
        </div>
      </nav>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal as="p" effect="up" className="statement" style={{ fontSize: 'var(--fs-lead)', color: 'var(--ink)', lineHeight: 1.55 }}>
            <RichText text={c.intro} />
          </Reveal>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`svc-block ${i % 2 ? 'svc-block--flip' : ''}`}>
          <div className="container svc-block__grid">
            <Reveal effect={i % 2 ? 'right' : 'left'}>
              <IconBadge icon={s.icon} tone="solid" />
              <h2>{s.title}</h2>
              <p className="svc-block__sub">{s.sub}</p>
              <p>
                <RichText text={s.body} />
              </p>
              <Checklist items={s.list} />
              {s.cards && (
                <div className="mini-cards">
                  {c.cards.map((card, n) => (
                    <div key={card.title} className="mini-card">
                      <IconBadge icon={CARD_ICONS[n]} size={20} />
                      <div>
                        <strong>{card.title}</strong>
                        <p>{card.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
            <Reveal effect={i % 2 ? 'left' : 'right'} className="svc-block__media">
              <img src={s.image} alt={s.title} loading="lazy" />
            </Reveal>
          </div>
        </section>
      ))}

      <StandardsList />

      <CtaBand title={c.ctaTitle} />
    </>
  );
}
