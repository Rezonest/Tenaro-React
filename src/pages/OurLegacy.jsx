import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { Atom, Award, CheckCircle, Droplet, Factory, Flame, Layers, Leaf, Lightbulb, LinkIcon, Refresh, ShieldCheck, Wrench, Zap } from '../components/Icons';
import { img, publicUrl } from '../data/site';

const ECOSYSTEM = [
  'Heavy Equipment Manufacturing & Precision Engineering',
  'Turnkey EPC Infrastructure & On-Site Project Management',
  'Plant Operations, Preventive Maintenance (O&M) & Technical Consultancy',
  'Industrial Trading, International Logistics & Supply Chain Coordination',
];

// Sectors served, each with an icon (shown as a two-column grid)
const SECTORS = [
  { label: 'Utility Power Generation', icon: Zap },
  { label: 'Sugar & Distillery', icon: Leaf },
  { label: 'Industrial Water Management', icon: Droplet },
  { label: 'Oil & Gas Infrastructure', icon: Flame },
  { label: 'Heavy Process Industries', icon: Factory },
  { label: 'Waste-to-Energy & Biomass', icon: Refresh },
  { label: 'Chemicals & Petrochemicals', icon: Layers },
  { label: 'Heavy Engineering & Metals', icon: Wrench },
  { label: 'Environmental Air Pollution Control', icon: ShieldCheck },
  { label: 'Nuclear & Defense Utilities', icon: Atom },
];

const CAPABILITIES = [
  {
    icon: Award,
    title: 'Inherited Engineering Expertise',
    text: 'Rooted in the rich engineering heritage of Dehu Engineering India, our core competency is backed by a multigenerational lineage of technical proficiency, strict quality compliance and reliable asset delivery.',
  },
  {
    icon: LinkIcon,
    title: 'Strategic Global Partnerships',
    text: 'Operating as the international gateway for the group, we establish cross-border collaborations, connect supply chains and build long-term partnerships across key markets in India, the Middle East and Africa.',
  },
  {
    icon: Factory,
    title: 'Scalable Industrial Infrastructure',
    text: 'Supported by substantial heavy engineering manufacturing footprints, our operations scale smoothly from initial custom components to complete, large-scale industrial assembly.',
  },
  {
    icon: Lightbulb,
    title: 'Next-Gen Innovation & O&M',
    text: 'We pair field-tested Operations and Maintenance (O&M) methodologies with modern, digital engineering tools to guarantee optimal plant availability, thermal efficiency and lifecycle reliability.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Engineering Solutions',
    text: 'Our forward-thinking project frameworks prioritize environmental compliance, lower carbon footprints, waste reduction and energy-efficient water and process loop systems.',
  },
];

export default function OurLegacy() {
  return (
    <>
      <PageHero
        title="Tenaro is a strategic extension of the Dehu Group of Companies"
        lead="Building the Future with Combined Expertise."
        image={img('2026/06/legacy-bg.png')}
        crumbs={[{ label: 'About Us', plain: true }, { label: 'Our Legacy' }]}
        above={
          // Dehu and Tenaro slide in from either side and meet with a flash (once, on load)
          <div className="merge" role="group" aria-label="Dehu Group and Tenaro Global">
            <span className="merge__tile merge__tile--dehu">
              <img src={publicUrl('/images/dehu-logo.webp')} alt="Dehu" width="207" height="96" />
            </span>
            <span className="merge__seam" aria-hidden="true" />
            <span className="merge__tile merge__tile--tenaro">
              <img src={publicUrl('/images/tenaro-wordmark.png')} alt="Tenaro" width="600" height="139" />
            </span>
          </div>
        }
      />


      <section className="section">
        <div className="container split split--top">
          <Reveal effect="left">
            <SectionHead kicker="The Evolution of Tenaro Global EPC Private Limited" title="A Strategic Extension of International Ambitions" className="section-head--tight" />
            <p className="lead">
              Tenaro Global EPC Private Limited was established as a definitive, strategic extension of the international
              business development activities originally engineered within Dehu Engineering (India) Private Limited.
              Driven by next-generation family leadership, the transition marks an evolution from localized
              industrial execution to global scale.
            </p>
            <p>
              As cross-border industrial opportunities expanded, a dedicated enterprise was structured to focus
              exclusively on global market penetration, international joint ventures, high-spec exports and
              utility-scale EPC project execution. This blueprint led to the formal incorporation of Tenaro Global EPC,
              deploying an agile, specialized international team while remaining fundamentally anchored to the
              multi-decadal manufacturing foundation of the Dehu Group.
            </p>
          </Reveal>
          <Reveal effect="right">
            <SectionHead kicker="The Dehu Group Ecosystem" title="Leveraging a Diversified B2B Industrial Ecosystem" className="section-head--tight" />
            <p>
              Through this foundational synergy, Tenaro seamlessly inherits the operational background of the Dehu Group
              of Companies. Dehu stands as a heavily diversified industrial ecosystem possessing deep capabilities
              across:
            </p>
            <ul className="eco-list">
              {ECOSYSTEM.map((e) => (
                <li key={e}>
                  <CheckCircle size={20} /> <span>{e}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Sectors served: a full-width row under both columns, so neither column is left with empty space */}
        <div className="container">
          <div className="sector-block">
          <Reveal as="p" effect="up" className="sector-block__intro">
            Collectively, this collaborative ecosystem serves mission-critical global sectors including:
          </Reveal>
          <Reveal as="ul" effect="up" delay={80} className="sector-list">
            {SECTORS.map(({ label, icon: Icon }) => (
              <li key={label}>
                <span className="sector-list__icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                {label}
              </li>
            ))}
          </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker="Our Global Growth Platform" title="End-to-End Capabilities" />
          <div className="card-grid card-grid--5">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} effect="up" delay={(i % 3) * 90} className="feature-card">
                <IconBadge icon={c.icon} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
