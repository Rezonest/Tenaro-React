import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { Checklist, CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { ChevronLeft, ChevronRight, ClipboardCheck, Compass, Factory, HardHat, Layers, Package, Scale, Ship, Users, Wrench, Zap } from '../components/Icons';
import { img, publicUrl } from '../data/site';

// The nine capability verticals of the DEC 2026 company profile. Checklist items are the section headings
// of each vertical's page in the brochure; pictures are taken from the brochure.
const VERTICALS = [
  {
    image: publicUrl('/images/solutions-01-bim-model.jpg'),
    contain: true,
    icon: Compass,
    title: 'Multidisciplinary Engineering, Simulation ＆ BIM',
    short: 'Engineering ＆ BIM',
    sub: 'Mechanical, piping, structural, electrical and advanced analysis engineering for boilers, process plants and industrial infrastructure.',
    items: [
      'Mechanical ＆ Thermal Engineering',
      'Piping Engineering ＆ Stress Analysis',
      'Civil, Structural ＆ Reinforcement Engineering',
      'Advanced Engineering Analysis (FEA ＆ CFD)',
      'Electrical, Instrumentation ＆ Control Engineering',
      'Specialised Non-Plant Infrastructure ＆ Renewable Structural Design',
    ],
  },
  {
    image: publicUrl('/images/solutions-02-fabricated-parts.jpg'),
    contain: true,
    icon: Factory,
    title: 'Heavy Manufacturing ＆ Certified Pressure Equipment and Vessels',
    short: 'Heavy Manufacturing',
    sub: 'Boiler pressure parts, certified pressure equipment, precision components and fabricated auxiliaries, fabricated to Indian Boiler Regulations (IBR).',
    items: [
      'Heavy ＆ Light Structural Steel Fabrication',
      'Boiler Pressure Parts ＆ Steam Generation Components',
      'Pressure Classification ＆ Compliance',
      'Precision Machining ＆ Industrial Hardware',
      'Industrial Fans, Blowers ＆ Air Movement Systems',
      'Fabricated Industrial Equipment ＆ Auxiliaries',
    ],
  },
  {
    image: publicUrl('/images/vertical-03-epc-waste-to-energy.jpg'),
    icon: Layers,
    title: 'Turnkey EPC, Energy, Biofuels ＆ Waste-to-Energy',
    short: 'Turnkey EPC ＆ Energy',
    sub: 'Turnkey thermal and captive power plants up to 15 MW and industrial boilers from 10 to 150 TPH, through erection, testing, commissioning and operational support.',
    items: [
      'Thermal Power and Captive Power Plants',
      'Industrial Boilers and Cogeneration Systems',
      'Sugar Mill Engineering and Processing Plants',
      'Bio-Ethanol and Distillery Engineering',
      'Municipal Solid Waste ＆ Waste-to-Energy Systems',
    ],
  },
  {
    image: publicUrl('/images/vertical-04-civil-erection-rigging.jpg'),
    icon: HardHat,
    title: 'Civil ＆ Ground Engineering, Heavy Erection ＆ Rigging',
    short: 'Civil ＆ Erection',
    sub: 'Foundations and excavation systems developed for industrial loads, ground conditions and practical site access, with heavy erection and piping installation.',
    items: [
      'Ground Engineering and Civil Substructures',
      'Heavy Equipment Erection and Rigging',
      'Structural Steel and Pre-Engineered Buildings',
      'High-Pressure Process Piping Installation',
    ],
  },
  {
    image: publicUrl('/images/vertical-05-plant-revamping.jpg'),
    icon: Wrench,
    title: 'Plant Revamping, Modernisation ＆ Emissions Retrofits',
    short: 'Revamping ＆ Retrofits',
    sub: 'Targeted upgrades that address changing fuel requirements, constrained steam output, aging equipment and tightening emissions obligations.',
    items: [
      'Fuel Conversion and Combustion System Retrofits',
      'Boiler Capacity Enhancement and Thermal Upgrades',
      'Air Pollution Control and Environmental Retrofits',
    ],
  },
  {
    image: publicUrl('/images/vertical-06-operations-maintenance.jpg'),
    icon: Zap,
    title: 'Operations, Maintenance ＆ Plant Field Services',
    short: 'O＆M ＆ Field Services',
    sub: 'Long-term O＆M, planned shutdowns, emergency repairs, technical audits and field services for safe, dependable operation.',
    items: [
      'Comprehensive Plant Operations and Maintenance',
      'Plant Shutdowns and Turnaround Management',
      'Technical Audits and Reliability Engineering',
      'Technical Workforce Supply ＆ Mobilisation',
    ],
  },
  {
    image: publicUrl('/images/solutions-07-air-cargo.jpg'),
    contain: true,
    icon: Package,
    title: 'Strategic Sourcing, Specialty Materials ＆ Project Logistics',
    short: 'Sourcing ＆ Logistics',
    sub: 'Technical buying, specialist distribution, supplier coordination and project logistics that bridge procurement and site delivery.',
    items: [
      'Industrial Procurement and Bought-Out Equipment',
      'Specialty Welding Consumables',
      'Industrial Lubricants',
      'Heavy Cargo and International Project Logistics',
    ],
  },
  {
    image: publicUrl('/images/vertical-08-quality-ndt.jpg'),
    icon: ClipboardCheck,
    title: 'Quality Assurance, Third-Party Inspection ＆ NDT',
    short: 'QA, Inspection ＆ NDT',
    sub: 'Quality management aligned with ISO 9001, 14001 and 45001, with non-destructive testing, pressure testing and inspection at every stage.',
    items: [
      'Quality Management and Compliance',
      'Non-Destructive Testing',
      'Pressure Testing and Third-Party Inspection',
    ],
  },
  {
    image: publicUrl('/images/vertical-09-industrial-staffing.jpg'),
    icon: Users,
    title: 'Industrial Staffing, Technical Recruitment ＆ Global Deputation',
    short: 'Staffing ＆ Deputation',
    sub: 'Permanent, contractual and temporary recruitment, trade-tested crews and workforce deputation for EPC, power and industrial projects.',
    items: [
      'Corporate and Technical Staffing Solutions',
      'Domestic and International Workforce Deputation',
      'Workforce Deployment and Project Support',
    ],
  },
];

const MODELS = [
  {
    icon: Layers,
    title: 'Turnkey EPC',
    text: 'Complete responsibility from engineering and procurement to construction and commissioning.',
  },
  {
    icon: Scale,
    title: 'Balance of Scope',
    text: 'Execution of defined project packages such as mechanical, procurement or supply scopes within a larger EPC framework.',
  },
  {
    icon: Ship,
    title: 'Trading ＆ Supply',
    text: 'Cross-border supply of equipment and materials by leveraging supplier networks, pricing advantages and logistics coordination.',
  },
];

const pad = (n) => String(n).padStart(2, '0');

// Tabs under the hero, one vertical shown at a time. The tab bar stays in view while scrolling;
// "Next" at the foot of each panel goes through the verticals one by one.
// A link such as /products-solutions#vertical-03 opens that vertical (used by the Home page cards).
const indexFromHash = (hash) => {
  const m = /^#vertical-(\d{1,2})$/.exec(hash || '');
  const n = m ? Number(m[1]) - 1 : -1;
  return n >= 0 && n < VERTICALS.length ? n : null;
};

function VerticalTabs() {
  const { hash } = useLocation();
  const [index, setIndex] = useState(() => indexFromHash(hash) ?? 0);
  // A new #vertical-NN link selects that vertical (adjusted during render, not in an effect)
  const [lastHash, setLastHash] = useState(hash);
  if (hash !== lastHash) {
    setLastHash(hash);
    const n = indexFromHash(hash);
    if (n != null) setIndex(n);
  }
  const count = VERTICALS.length;
  const tabRefs = useRef([]);
  const panelRef = useRef(null);

  // Arriving with a #vertical-NN link: select that vertical and open the page on it, with the tab bar
  // at the top of the screen and the vertical's panel below (hero scrolled out of view; the header hides
  // on the way down). The app scrolls to the top on every page change after this runs, so wait a moment,
  // then jump; a second jump after fonts settle keeps it exact.
  const navRef = useRef(null);
  useEffect(() => {
    const n = indexFromHash(hash);
    if (n == null) return undefined;
    const row = tabRefs.current[n]?.parentElement;
    const tab = tabRefs.current[n];
    if (row && tab) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    const jump = () => {
      // Measured from the end of the hero: the tab bar itself is sticky, so its own position moves.
      // 'instant', because 'auto' follows the site's smooth scrolling and would still be moving.
      const hero = navRef.current?.previousElementSibling;
      if (!hero) return;
      window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY, behavior: 'instant' });
    };
    const t1 = setTimeout(jump, 60);
    const t2 = setTimeout(jump, 400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [hash]);
  const v = VERTICALS[index];
  const prev = VERTICALS[(index - 1 + count) % count];
  const next = VERTICALS[(index + 1) % count];

  const show = (i, { focusTab = false, toPanel = false } = {}) => {
    const n = ((i % count) + count) % count;
    setIndex(n);
    const tab = tabRefs.current[n];
    tab?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    if (focusTab) tab?.focus();
    // From the foot of a long panel, bring the new panel's top back into view
    if (toPanel && panelRef.current && panelRef.current.getBoundingClientRect().top < 0) {
      panelRef.current.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="vtabs" ref={navRef} aria-label="Capability verticals">
        <div
          className="container vtabs__inner"
          role="tablist"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') show(index + 1, { focusTab: true });
            if (e.key === 'ArrowLeft') show(index - 1, { focusTab: true });
          }}
        >
          {VERTICALS.map((t, i) => (
            <button
              key={t.title}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`vtab-${i}`}
              aria-selected={i === index}
              aria-controls="vpanel"
              tabIndex={i === index ? 0 : -1}
              className={i === index ? 'is-active' : ''}
              onClick={() => show(i, { toPanel: true })}
            >
              <span className="vtabs__num">{pad(i + 1)}</span>
              {t.short}
            </button>
          ))}
        </div>
      </nav>

      <section className="section vpanel-section">
        <div className="container">
          <article key={index} ref={panelRef} id="vpanel" role="tabpanel" aria-labelledby={`vtab-${index}`} className="vpanel">
            <div className={`vpanel__media ${v.contain ? 'vpanel__media--contain' : ''}`}>
              <img src={v.image} alt="" />
              <span className="vpanel__bignum" aria-hidden="true">
                {pad(index + 1)}
              </span>
            </div>
            <div className="vpanel__body">
              <div className="vpanel__head">
                <IconBadge icon={v.icon} tone="solid" />
                <p className="vpanel__kicker">
                  Vertical {pad(index + 1)} <span>of {pad(count)}</span>
                </p>
              </div>
              <h2 className="vpanel__title">{v.title}</h2>
              <p className="vpanel__sub">{v.sub}</p>
              <Checklist items={v.items} />
              <div className="vpanel__foot">
                <button type="button" className="vpanel__step" onClick={() => show(index - 1, { toPanel: true })}>
                  <ChevronLeft size={18} /> <span>{prev.short}</span>
                </button>
                <button type="button" className="btn btn--primary btn--sm vpanel__next" onClick={() => show(index + 1, { toPanel: true })}>
                  Next: {next.short} <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default function ProductsSolutions() {
  return (
    <>
      <PageHero
        title="Products and Solutions"
        lead="Nine capability verticals under one roof, combining engineering, manufacturing, EPC contracting, procurement and global supply."
        image={img('2026/04/ps1-1.png')}
        crumbs={[{ label: 'Products ＆ Solutions' }]}
      />

      <VerticalTabs />

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker="Engagement models" title="Flexible ways to work with us" />
          <div className="card-grid card-grid--3">
            {MODELS.map((m, i) => (
              <Reveal key={m.title} effect="up" delay={i * 100} className="feature-card">
                <IconBadge icon={m.icon} tone="solid" />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal effect="up" className="statement">
            <h2>
              At Tenaro, our solutions are defined by <span>clarity in scope, strength in sourcing</span> and discipline
              in execution.
            </h2>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
