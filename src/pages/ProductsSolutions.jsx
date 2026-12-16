import Reveal from '../components/Reveal';
import { Checklist, CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { ClipboardCheck, Coins, Factory, Flame, Layers, Scale, Ship, Sun, Target, Clock } from '../components/Icons';
import { img } from '../data/site';

const SECTORS = [
  {
    image: img('2026/04/solar.png'),
    icon: Sun,
    title: 'Energy Sector (Renewable and Conventional)',
    sub: 'Support for solar, wind and thermal power projects.',
    items: ['Solar PV modules', 'Wind auxiliary systems', 'Thermal power', 'Electrical infrastructure'],
  },
  {
    image: img('2026/04/Untitled-design-15.png'),
    icon: Flame,
    title: 'Oil and Gas',
    sub: 'Support for upstream, midstream and downstream operations.',
    items: ['Static equipment (tanks, vessels)', 'Piping systems (fittings, flanges)', 'Structural fabrication', 'Procurement'],
  },
  {
    image: img('2026/04/process.png'),
    icon: Factory,
    title: 'Process Industry Solutions',
    sub: 'Support for manufacturing, chemical and industrial production.',
    items: ['Industrial machinery', 'Fluid handling', 'Fabrication components', 'Project support services'],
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
    title: 'Trading & Supply',
    text: 'Cross-border supply of equipment and materials by leveraging supplier networks, pricing advantages and logistics coordination.',
  },
];

const APPROACH = [
  { icon: ClipboardCheck, title: 'Scope Clarity', text: 'Clear definition and responsibility mapping.' },
  { icon: Target, title: 'Capability Alignment', text: 'Matching the right competencies and partners to each scope.' },
  { icon: Coins, title: 'Cost Efficiency', text: 'Optimized sourcing and cost control at every stage.' },
  { icon: Clock, title: 'Discipline', text: 'Reliable execution through coordinated project management.' },
];

export default function ProductsSolutions() {
  return (
    <>
      <PageHero
        title="Products and Solutions"
        lead="Sector-focused solutions across the energy, oil and gas, and process industries through a combination of EPC contracting, procurement and global supply solutions."
        image={img('2026/04/ps1-1.png')}
        crumbs={[{ label: 'Products & Solutions' }]}
      />

      <section className="section">
        <div className="container">
          <SectionHead
            kicker="Sectors"
            title="Where we deliver"
            lead="Our involvement spans turnkey project execution, balance-of-scope participation and equipment supply, depending on project requirements."
          />
          {SECTORS.map((s) => (
            <Reveal key={s.title} effect="up" className="sector-row">
              <div className="sector-row__media">
                <img src={s.image} alt="" loading="lazy" />
              </div>
              <div className="sector-row__body">
                <IconBadge icon={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.sub}</p>
                <Checklist items={s.items} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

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

      <section className="section section--navy">
        <div className="container approach">
          <SectionHead
            light
            kicker="Solution approach"
            title="Structured for feasibility, viability and practicality"
            lead="Our solutions are structured based on project feasibility, commercial viability and execution practicality."
            className="section-head--tight"
          />
          <ul className="approach__steps">
            {APPROACH.map((a, i) => (
              <Reveal as="li" key={a.title} effect="up" delay={i * 90}>
                <IconBadge icon={a.icon} tone="glass" />
                <strong>{a.title}</strong>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </ul>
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
