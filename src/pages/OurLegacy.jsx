import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { CheckCircle, Factory, Leaf, LinkIcon, Award, Lightbulb } from '../components/Icons';
import { img } from '../data/site';

const ECOSYSTEM = [
  'Heavy Equipment Manufacturing & Precision Engineering',
  'Turnkey EPC Infrastructure & On-Site Project Management',
  'Plant Operations, Preventive Maintenance (O&M) & Technical Consultancy',
  'Industrial Trading, International Logistics & Supply Chain Coordination',
];

const SECTORS = ['Utility Power Generation', 'Sugar & Distillery', 'Industrial Water Management', 'Oil & Gas Infrastructure', 'Heavy Process Industries'];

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
        title="Building the Future with Combined Expertise."
        lead="A strategic extension of the international ambitions of the Dehu Group of Companies."
        image={img('2026/06/legacy-bg.png')}
        crumbs={[{ label: 'About Us', to: '/about-us' }, { label: 'Our Legacy' }]}
      />


      <section className="section">
        <div className="container split split--top">
          <Reveal effect="left">
            <SectionHead kicker="The Evolution of Tenaro Global EPC Private Limited" title="A Strategic Extension of International Ambitions" className="section-head--tight" />
            <p className="lead">
              Tenaro Global EPC Private Limited was established as a definitive, strategic extension of the international
              business development activities originally engineered within Dehu Engineering (India) Private Limited.
              Driven by the next-generation family leadership, the transition marks an evolution from localized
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
            <h2 style={{ fontSize: 'clamp(24px, 2.4vw, 32px)' }}>Leveraging a Diversified B2B Industrial Ecosystem</h2>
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
            <p>Collectively, this collaborative ecosystem serves mission-critical global sectors including:</p>
            <ul className="chips">
              {SECTORS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="split split--top" style={{ marginBottom: 'clamp(36px, 4vw, 56px)' }}>
            <SectionHead kicker="Our Global Growth Platform" title="End-to-End Capabilities" className="section-head--tight" />
            <Reveal as="p" effect="up" className="lead" style={{ margin: 0 }}>
              The mission of Tenaro is to serve as the international growth platform for the Dehu Group, leveraging this
              foundation of engineering excellence, manufacturing strength and project execution capability to pursue
              large-scale EPC opportunities and develop long-term partnerships across global markets.
            </Reveal>
          </div>
          <div className="card-grid card-grid--5">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} effect="up" delay={(i % 3) * 90} className="feature-card">
                <IconBadge icon={c.icon} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal effect="up" className="legacy-diagram" style={{ maxWidth: 520, margin: 'clamp(36px, 4vw, 56px) auto 0' }}>
            <img src={img('2026/06/Our-Legacy.png')} alt="Dehu Group ecosystem: engineering, manufacturing and logistics" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
