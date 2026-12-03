import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import { Checklist, CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { Coins, Globe, HardHat, Layers, Scale, Search, ShieldCheck, Truck, Wrench, Package } from '../components/Icons';
import { img } from '../data/site';
import { STANDARDS } from '../data/international';
import { useT } from '../i18n';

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

const SOURCING_CARDS = [
  { icon: Search, title: 'Global Connectors', text: 'Quality inspection & Factory Acceptance Tests (FAT).' },
  { icon: Truck, title: 'Global Logistics', text: 'Logistics and customs coordination for every consignment.' },
  { icon: Globe, title: 'Global Connectivity', text: 'Built on our deep roots in the Dehu Group’s supply chain history.' },
  { icon: Coins, title: 'Currency Strategy', text: 'A procurement strategy built on ‘Price Arbitrage’.' },
];

const SERVICES = [
  {
    id: 'turnkey-epc',
    icon: Layers,
    nav: 'Turnkey EPC',
    title: 'Turnkey EPC Execution',
    sub: 'One Partner. Zero Complexity.',
    image: img('2026/04/Untitled-design-15.png'),
    tag: 'Single Point Responsibility',
    body: (
      <>
        Our <strong>Engineering, Procurement and Construction (EPC) model</strong> is built on the principle of ‘Single
        Point Responsibility.’ We manage the entire project lifecycle, absorbing the logistical and technical risks so
        our clients don’t have to. By integrating every phase, from feasibility studies to final handover, we deliver
        seamless execution with a focus on ‘Concept to Commissioning’ speed.
      </>
    ),
    items: ['Full Project Lifecycle Management', 'Single Point of Contact for Stakeholders', 'Rigorous Risk Mitigation & Compliance'],
  },
  {
    id: 'engineering',
    icon: Wrench,
    nav: 'Engineering',
    title: 'Value Driven Engineering',
    sub: 'Designing for Real World Performance.',
    // Engineering drawings photo: CC0 / public domain, via rawpixel.com/image/5946602 (no attribution required)
    image: img('value-engineering-blueprint.webp'),
    tag: 'Value Engineering',
    body: (
      <>
        At Tenaro, engineering is more than just drafting; it is about optimization. We bridge the gap between
        theoretical design and site-ready execution. Our technical team focuses on ‘Value Engineering’, identifying
        cost-saving opportunities in the design phase that reduce material waste and energy consumption without
        sacrificing structural integrity.
      </>
    ),
    items: ['Basic & Detailed Engineering Packages', 'Technical Feasibility & System Integration', 'Process Optimization for Industrial Efficiency'],
  },
  {
    id: 'sourcing',
    icon: Package,
    nav: 'Global Sourcing',
    title: 'Strategic Global Sourcing',
    sub: 'Global Reach. Local Cost Advantage.',
    image: img('2026/04/2.png'),
    tag: 'Price Arbitrage',
    body: (
      <>
        Leveraging our deep roots in the Dehu Group’s supply chain history, Tenaro Global provides a strategic advantage
        in material acquisition. We tap into a vetted international network of suppliers to source high-spec equipment
        and raw materials. Our procurement strategy is built on ‘Price Arbitrage’, finding the best global value to
        ensure your project stays under budget.
      </>
    ),
    items: ['Vetted International Vendor Network', 'Quality Inspection & Factory Acceptance Tests (FAT)', 'Global Logistics & Customs Coordination'],
    cards: SOURCING_CARDS,
  },
  {
    id: 'construction',
    icon: HardHat,
    nav: 'Construction',
    title: 'Precision Construction & Management',
    sub: 'On Schedule. On Budget. Beyond Safety Standards.',
    image: img('2026/04/3-1.png'),
    tag: 'Zero Accident Workplace',
    body: (
      <>
        Site execution is where the plan meets the ground. Tenaro’s construction management team prioritises ground
        mobilisation, safety and the schedule. We deploy agile on-ground coordination to manage labour, machinery and
        logistics resources. Our goal is a Zero Accident workplace and a construct that meets every structural
        objective.
      </>
    ),
    items: ['On-Site Installation Supervision', 'Erection & Commissioning of Industrial Units', 'Strict HSE (Health, Safety, Environment) Protocols'],
  },
  {
    id: 'trade',
    icon: Scale,
    nav: 'Trade & Commerce',
    title: 'Strategic Trade & Commercial Bridges',
    sub: 'Efficient Flows for Global Markets.',
    image: img('2026/04/serv-5-1.png'),
    tag: 'India · Middle East · Africa',
    body: (
      <>
        Beyond physical construction, Tenaro Global acts as a commercial bridge. We identify cross-border trade
        opportunities, leveraging supply chain efficiency to create value. By managing the complexities of
        international trade, we enable the smooth flow of industrial goods and materials between India, the Middle
        East and Africa.
      </>
    ),
    items: ['Cross-Border Market Identification', 'Supply Chain Optimization & Arbitrage', 'Strategic Outsourcing Solutions'],
  },
];

export default function Services() {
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
        title="Integrated Solutions. Absolute Precision."
        lead="A comprehensive suite of engineering and commercial services designed to navigate the complexities of modern industrial projects."
        image={img('2026/04/serv-5-1.png')}
        crumbs={[{ label: 'Services' }]}
      />

      <nav className="svc-nav" aria-label="Services">
        <div className="container svc-nav__inner">
          {SERVICES.map((s) => (
            <button key={s.id} type="button" className={active === s.id ? 'is-active' : ''} onClick={() => go(s.id)}>
              <s.icon size={16} /> {s.nav}
            </button>
          ))}
        </div>
      </nav>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal as="p" effect="up" className="statement" style={{ fontSize: 'clamp(19px, 1.9vw, 24px)', color: 'var(--ink)', lineHeight: 1.55 }}>
            <strong>Tenaro Global</strong> provides a comprehensive suite of engineering and commercial services designed
            to navigate the complexities of modern industrial projects. From the initial blueprint to the final
            commissioning, we provide a unified framework that ensures cost efficiency, safety and global standards of
            excellence.
          </Reveal>
        </div>
      </section>

      {SERVICES.map((s, i) => (
        <section key={s.id} id={s.id} className={`svc-block ${i % 2 ? 'svc-block--flip' : ''}`}>
          <div className="container svc-block__grid">
            <Reveal effect={i % 2 ? 'right' : 'left'}>
              <IconBadge icon={s.icon} tone="solid" />
              <h2>{s.title}</h2>
              <p className="svc-block__sub">{s.sub}</p>
              <p>{s.body}</p>
              <Checklist items={s.items} />
              {s.cards && (
                <div className="mini-cards">
                  {s.cards.map((c) => (
                    <div key={c.title} className="mini-card">
                      <IconBadge icon={c.icon} size={20} />
                      <div>
                        <strong>{c.title}</strong>
                        <p>{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
            <Reveal effect={i % 2 ? 'left' : 'right'} className="svc-block__media">
              <img src={s.image} alt={s.title} loading="lazy" />
              <span className="svc-block__tag">
                <ShieldCheck size={20} /> {s.tag}
              </span>
            </Reveal>
          </div>
        </section>
      ))}

      <StandardsList />

      <CtaBand title="Need a partner for your next project?" />
    </>
  );
}
