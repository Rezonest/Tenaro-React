import { useState } from 'react';
import Reveal from '../components/Reveal';
import { CtaBand, PageHero, SectionHead } from '../components/ui';
import { MapPin } from '../components/Icons';
import { img } from '../data/site';

const DEHU = img('2026/04/Untitled-design-20.png');

const GROUPS = [
  {
    id: 'domestic',
    title: 'Domestic',
    partners: [
      { logo: DEHU, name: 'Dehu Engineering & Services', city: 'Chennai' },
      { logo: DEHU, name: 'Dehu Projects & Constructions', city: 'Tiruchirappalli' },
      { logo: img('2026/04/website-logo-size-1.png'), name: 'Radiant Engineering & Services', city: 'Pune' },
      { logo: DEHU, name: 'Dehu Engineering (India) Private Limited', city: 'Pune' },
      { logo: img('2026/04/Stratix-Logo-original-File-1.pdf-1.png'), name: 'Stratix Engineering & Services', city: 'Ahmedabad' },
      { logo: img('2026/04/Untitled-design-7.jpg'), name: 'Lero Engineering & Services', city: 'Chennai' },
      { logo: img('2026/04/Maxima-Logo-original-File-2-1.png'), name: 'Maxima Engineering', city: 'Tiruchirappalli' },
      { logo: img('2026/04/Untitled-design-6.jpg'), name: 'DK Engineers', city: 'Bangalore' },
      { logo: img('2026/04/Untitled-design-2.jpg'), name: 'Flowsun Equipment & Services', city: 'Chennai' },
      { logo: img('2026/04/Untitled-design-3.jpg'), name: 'Total Energy Engineering & Services', city: 'Bangalore' },
      { logo: img('2026/04/Glory-website.png'), name: 'Glory Energy Consultant & Engineering Services', city: 'Mysore' },
      { logo: img('2026/04/website-logo-size.png'), name: 'Sourcebridge Solutions', city: 'Hyderabad' },
    ],
  },
  {
    id: 'international',
    title: 'International',
    partners: [
      { logo: img('2026/04/website-logo-size-2.png'), name: 'Fusion EPC Global Pte Ltd', city: 'Singapore' },
      { logo: img('2026/04/website-logo-size.jpeg'), name: 'Apex Projects & Services Pty Ltd', city: 'Australia' },
    ],
  },
  {
    id: 'associates',
    title: 'Associate Companies',
    partners: [
      { logo: img('2026/04/website-logo-size-3.png'), name: 'Bhumatech Engineering & Services', city: 'Tiruchirappalli' },
      { logo: img('2026/04/website-logo-size-1.jpeg'), name: 'Sugavi Enterprises', city: 'Coimbatore' },
      { logo: img('2026/04/website-logo-size-8.png'), name: 'Powergent Consultancy Services', city: 'Tiruchirappalli' },
      { logo: img('2026/04/website-logo-size-_1_.jpeg'), name: 'GRV Engineering & Services', city: 'Tiruchirappalli' },
      { logo: img('2026/04/website-logo-size-5.png'), name: 'RK Projects & Services', city: 'Mumbai' },
      { logo: img('2026/04/website-logo-size-1-1.png'), name: 'Core Axis Global Solutions', city: 'New Delhi' },
      { logo: img('2026/04/website-logo-size-4.png'), name: 'Vinay Trans Logistics', city: 'Pune' },
      { logo: img('2026/04/website-logo-size-2-1.png'), name: 'Trois Plus Industries LLP', city: 'Ahmedabad' },
      { logo: img('2026/04/website-logo-size-6.png'), name: 'Akaya Engineering LLP', city: 'New Delhi' },
    ],
  },
];

const initials = (name) =>
  name
    .replace(/[^A-Za-z ]/g, ' ')
    .split(' ')
    .filter((w) => w && !['and', 'of', 'Pvt', 'Ltd', 'LLP', 'Pte', 'Pty'].includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

function Logo({ src, name }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="partner__mono" aria-hidden="true">{initials(name)}</span>;
  return <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} />;
}

export default function OurPartners() {
  const [tab, setTab] = useState('all');
  const groups = tab === 'all' ? GROUPS : GROUPS.filter((g) => g.id === tab);
  const total = GROUPS.reduce((n, g) => n + g.partners.length, 0);

  return (
    <>
      <PageHero
        title="Our Partners"
        lead="A strong and reliable industrial ecosystem of manufacturing partners, engineering collaborators and supplier networks across India and international markets."
        image={img('2026/04/3.jpeg')}
        crumbs={[{ label: 'About Us', to: '/about-us' }, { label: 'Our Partners' }]}
      />

      <section className="section">
        <div className="container split split--top">
          <SectionHead kicker="Our ecosystem" title="Backed by established industry environments" className="section-head--tight" />
          <Reveal effect="up">
            <p className="lead">
              Tenaro Global EPC operates with access to a strong and reliable industrial ecosystem, supported by
              experienced manufacturing partners, engineering collaborators and supplier networks across India and
              international markets.
            </p>
            <p>
              The company benefits from its association with established industry environments, including exposure to
              organizations such as Dehu Engineering India Private Limited, which brings extensive experience in
              industrial manufacturing and engineering systems.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partners-label">
            <h2>Boilers &amp; Powerplants (EPC)</h2>
            <p>{total} partner and associate companies</p>
          </div>

          <div className="tabs" role="tablist" aria-label="Partner groups">
            <button type="button" role="tab" aria-selected={tab === 'all'} className={tab === 'all' ? 'is-active' : ''} onClick={() => setTab('all')}>
              All <span>{total}</span>
            </button>
            {GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={tab === g.id}
                className={tab === g.id ? 'is-active' : ''}
                onClick={() => setTab(g.id)}
              >
                {g.title} <span>{g.partners.length}</span>
              </button>
            ))}
          </div>

          {groups.map((g) => (
            <div key={g.id} style={{ marginBottom: 40 }}>
              {tab === 'all' && <h3 style={{ marginBottom: 16 }}>{g.title}</h3>}
              <div className="partner-grid">
                {g.partners.map((p, i) => (
                  <Reveal key={p.name} effect="up" delay={(i % 4) * 60} className="partner">
                    <figure className="partner__logo">
                      <Logo src={p.logo} name={p.name} />
                    </figure>
                    <div className="partner__body">
                      <strong>{p.name}</strong>
                      <span>
                        <MapPin size={14} /> {p.city}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Interested in partnering with Tenaro?" text="We are always open to reliable manufacturing, engineering and supply partners across India and international markets." primary={{ label: 'Get in Touch', to: '/contact' }} />
    </>
  );
}
