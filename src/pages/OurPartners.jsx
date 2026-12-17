import { useState } from 'react';
import Reveal from '../components/Reveal';
import { CtaBand, PageHero, SectionHead } from '../components/ui';
import { img, publicUrl } from '../data/site';

// Group companies, as listed in the "Kasiraj Ganapathy · Group Companies" profile.
// Each card shows only the logo and the company name. A company listed at more than one location
// appears once. Logos live in public/images/partners/; a missing logo shows the company's initials.
const L = (file) => publicUrl(`/images/partners/${file}.png`);
const TENARO = L('tenaro');
const DEHU = L('dehu');
const POWERGENT = L('powergent');

const GROUPS = [
  {
    id: 'domestic',
    title: 'Domestic',
    sectors: [
      {
        title: 'EPC Companies',
        companies: [
          { name: 'Dehu Engineering India Private Limited', logo: DEHU },
          { name: 'Tenaro Global EPC Private Limited', logo: TENARO },
          { name: 'Dehu Engineering ＆ Services', logo: DEHU },
          { name: 'Glory Energy Engineering and Consultant', logo: L('glory-energy') },
          { name: 'Powergent Engineering ＆ Technologies', logo: POWERGENT },
          { name: 'CoreAxis Global Solutions', logo: L('coreaxis') },
        ],
      },
      {
        title: 'Engineering',
        companies: [
          { name: 'Lero Engineering ＆ Services', logo: L('lero') },
          { name: 'Vaarahi Engineering', logo: null },
          { name: 'Bhumatech Engineering ＆ Services', logo: L('bhumatech') },
          { name: 'DK Engineering', logo: L('dk-engineering') },
          { name: 'Vrihad Engineering ＆ Services', logo: L('vrihad') },
          { name: 'DraftAxis Engineering ＆ Services', logo: L('draftaxis') },
        ],
      },
      {
        title: 'Manufacturing',
        companies: [
          { name: 'Flowsun Equipment ＆ Services', logo: L('flowsun') },
          { name: 'Trois Plus Industries LLP', logo: L('trois-plus') },
          { name: 'Akaya Engineering LLP', logo: L('akaya') },
          { name: 'Source Bridge Solutions', logo: L('source-bridge') },
          { name: 'Total Energy Engineering ＆ Services', logo: L('total-energy') },
          { name: 'Axcel Force Manufacturing ＆ Services', logo: L('axcel-force') },
          { name: 'Vertex Fabricators ＆ Services', logo: L('vertex') },
          { name: 'Unique Engineering', logo: L('unique-engineering') },
        ],
      },
      {
        title: 'Services – Construction',
        companies: [
          { name: 'Dehu Projects ＆ Construction', logo: DEHU },
          { name: 'SR Engineers', logo: L('sr-engineers') },
          { name: 'GEM Projects ＆ Services', logo: L('gem') },
          { name: 'Powergent Projects ＆ Construction', logo: POWERGENT },
        ],
      },
      {
        title: 'Services – O＆M',
        companies: [
          { name: 'Radiant Engineering ＆ Services', logo: L('radiant') },
          { name: 'Latent Energy Solutions', logo: L('latent-energy') },
        ],
      },
      {
        title: 'External Services',
        companies: [
          { name: 'Rezonest Digital ＆ Services', logo: L('rezonest') },
          { name: 'Third Eye Quality Inspection ＆ Services', logo: L('third-eye') },
          { name: 'Special Talent Services', logo: L('special-talent') },
        ],
      },
      {
        title: 'Marketing',
        companies: [
          { name: 'GRV Engineering', logo: L('grv') },
          { name: 'SpectrOm Engineering ＆ Services', logo: L('spectrom') },
        ],
      },
      {
        title: 'FMCG Business',
        companies: [
          { name: 'Miruthika Enterprises', logo: L('miruthika') },
          { name: 'Kalgidhar Enterprises ＆ Solutions', logo: L('kalgidhar') },
          { name: 'Maysiri Enterprises', logo: L('maysiri') },
        ],
      },
      {
        title: 'Hotels ＆ Restaurants',
        companies: [
          { name: 'News Kitchen', logo: L('news-kitchen') },
          { name: 'Shree Lakshmi Vilas', logo: L('shree-lakshmi-vilas') },
        ],
      },
      {
        title: 'Fitness ＆ Hospitals',
        companies: [{ name: 'Her Space Fitness Studio', logo: L('her-space') }],
      },
      {
        title: 'Real Estate ＆ Land Development',
        companies: [{ name: 'Grove Spaces', logo: L('grove-spaces') }],
      },
    ],
  },
  {
    id: 'international',
    title: 'International',
    sectors: [
      {
        title: 'Tenaro Global EPC',
        companies: [
          { name: 'Apex Projects ＆ Services', logo: L('apex') },
          { name: 'Fusion Global EPC Pte Ltd', logo: L('fusion-global') },
          { name: 'Tekno Vyote Engineering Solutions Limited', logo: L('tekno-vyote') },
          { name: 'Grandspan Engineering ＆ Projects Limited', logo: L('grandspan') },
          { name: 'Stochos Engineering ＆ Projects Limited', logo: L('stochos') },
          { name: 'Tenaro Global UG', logo: TENARO },
          { name: 'Stratech', logo: img('2026/11/stratech.png') },
          { name: 'Tenaro Global Canada', logo: TENARO },
          { name: 'Tenaro Global USA', logo: TENARO },
          { name: 'Tenaro Global LLC', logo: TENARO },
          { name: 'Tenaro Global Brazil', logo: TENARO },
        ],
      },
      {
        title: 'Powergent',
        companies: [
          { name: 'Powergent Energy Solutions SDN BHD', logo: POWERGENT },
          { name: 'Powergent Engineering (Thailand) Co Ltd', logo: POWERGENT },
          { name: 'Powerget Trading Corporation', logo: POWERGENT },
          { name: 'Powergent Energy Solutions', logo: POWERGENT },
        ],
      },
    ],
  },
];

const countOf = (g) => g.sectors.reduce((n, s) => n + s.companies.length, 0);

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
  if (!src || failed) return <span className="partner__mono" aria-hidden="true">{initials(name)}</span>;
  return <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export default function OurPartners() {
  const [tab, setTab] = useState('all');
  const groups = tab === 'all' ? GROUPS : GROUPS.filter((g) => g.id === tab);
  const total = GROUPS.reduce((n, g) => n + countOf(g), 0);

  return (
    <>
      <PageHero
        title="Our Partners"
        lead="A strong and reliable industrial ecosystem of manufacturing partners, engineering collaborators and supplier networks across India and international markets."
        image={img('2026/04/3.jpeg')}
        crumbs={[{ label: 'About Us', plain: true }, { label: 'Our Partners' }]}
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
            <h2>Group Companies</h2>
            <p>{total} companies in India and abroad</p>
          </div>

          <div className="tabs" role="tablist" aria-label="Company groups">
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
                {g.title} <span>{countOf(g)}</span>
              </button>
            ))}
          </div>

          {groups.map((g) => (
            <div key={g.id} className="partner-group">
              {tab === 'all' && <h3 className="partner-group__title">{g.title}</h3>}
              {g.sectors.map((s) => (
                <div key={s.title} className="partner-sector">
                  <h4 className="partner-sector__title">
                    {s.title} <span>{s.companies.length}</span>
                  </h4>
                  <ul className="partner-grid">
                    {s.companies.map((p, i) => (
                      <Reveal as="li" key={p.name} effect="up" delay={(i % 4) * 60} className="partner">
                        <figure className="partner__logo">
                          <Logo src={p.logo} name={p.name} />
                        </figure>
                        <strong className="partner__name">{p.name}</strong>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Interested in partnering with Tenaro?" text="We are always open to reliable manufacturing, engineering and supply partners across India and international markets." primary={{ label: 'Get in Touch', to: '/contact' }} />
    </>
  );
}
