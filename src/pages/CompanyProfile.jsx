import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { CheckCircle, ClipboardCheck, Compass, Globe, HardHat, Package, TrendingUp } from '../components/Icons';
import { img } from '../data/site';

const SCOPE = [
  { icon: HardHat, title: 'EPC Contracting', text: 'Complete engineering, procurement and construction solutions.' },
  { icon: Package, title: 'Procurement & Sourcing', text: 'A strategic global network for critical materials and equipment.' },
  { icon: ClipboardCheck, title: 'Project Execution Support', text: 'Ensuring on-time, within-budget project delivery.' },
  { icon: Globe, title: 'Cross-Border Trade', text: 'Investigating international markets and logistics.' },
];

const STRENGTHS = [
  'Exposure to industrial manufacturing environments',
  'Access to a robust network of suppliers and execution partners',
  'Flexibility in approach and scalability in delivery',
];

export default function CompanyProfile() {
  return (
    <>
      <PageHero
        title="Company Profile"
        lead="A structured, execution-focused EPC platform that combines engineering understanding with commercial awareness."
        image={img('2026/04/Untitled-design-15.png')}
        crumbs={[{ label: 'About Us', to: '/about-us' }, { label: 'Company Profile' }]}
      />

      <section className="section">
        <div className="container split split--top">
          <Reveal effect="left">
            <SectionHead kicker="Overview" title="Tenaro Global EPC Private Limited" className="section-head--tight" />
          </Reveal>
          <Reveal effect="right">
            <p className="lead">
              Tenaro Global EPC Private Limited is a multi-sector Engineering, Procurement and Construction company
              focused on project execution, global procurement and trade-driven solutions across international markets.
            </p>
            <p>
              The company has been established with a clear intent to build a structured and execution-focused EPC
              platform that combines engineering understanding with commercial awareness.
            </p>
          </Reveal>
        </div>
        <div className="container" style={{ marginTop: 'clamp(36px, 5vw, 64px)' }}>
          <Reveal effect="up" className="journey">
            <span className="journey__year" aria-hidden="true">
              2026
            </span>
            <div>
              <h2>Established 2026: Our Early Journey</h2>
              <p>
                As a new organisation, established in 2026, Tenaro is in the early stages of its journey. Our immediate
                focus is on building strong execution capability, developing reliable partnerships and delivering
                consistent performance from the very first engagement.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker="What we cover" title="Scope of Operations" />
          <div className="card-grid card-grid--4">
            {SCOPE.map((s, i) => (
              <Reveal key={s.title} effect="up" delay={i * 90} className="feature-card">
                <IconBadge icon={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <SectionHead light kicker="Our strengths" title="What we bring to every engagement" />
          <div className="strengths">
            {STRENGTHS.map((s, i) => (
              <Reveal key={s} effect="up" delay={i * 110} className="strength">
                <IconBadge icon={CheckCircle} tone="glass" />
                <p>{s}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal effect="up" className="statement">
            <h2>
              Tenaro is designed to be <span>lean, responsive and globally oriented</span>
            </h2>
            <p>with a strong emphasis on learning, adaptability and continuous improvement.</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <Reveal effect="left" className="split__media">
            <img src={img('2026/04/1.jpeg')} alt="Industrial boiler plant structure" loading="lazy" style={{ aspectRatio: '16 / 10' }} />
          </Reveal>
          <Reveal effect="right">
            <SectionHead kicker="Looking ahead" title="Priority for the future" className="section-head--tight" />
            <p className="lead">
              As we move forward, our priority is to build a credible track record through disciplined execution and
              long-term client relationships.
            </p>
            <ul className="chips" style={{ marginTop: 24 }}>
              <li>
                <TrendingUp size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                Disciplined execution
              </li>
              <li>
                <Compass size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                Long-term relationships
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
