import { useState } from 'react';
import Reveal from '../components/Reveal';
import { CtaBand, PageHero, SectionHead } from '../components/ui';
import { img, publicUrl } from '../data/site';
import { interpolate, useT } from '../i18n';

// Group companies, as listed in the "Kasiraj Ganapathy · Group Companies" profile.
// Each card shows only the logo and the company name. A company listed at more than one location
// appears once. Logos live in public/images/partners/; a missing logo shows the company's initials.
const L = (file) => publicUrl(`/images/partners/${file}.png`);
const TENARO = L('tenaro');
const DEHU = L('dehu');
const POWERGENT = L('powergent');

// `key`: heading from partners.<key> in src/i18n/pages; `title`: a proper name, the same in every language.
const GROUPS = [
  {
    id: 'domestic',
    key: 'domestic',
    sectors: [
      {
        key: 'epc',
        companies: [
          { name: 'Dehu Engineering India Private Limited', logo: DEHU },
          { name: 'Dehu Engineering ＆ Services', logo: DEHU },
          { name: 'Glory Energy Engineering and Consultant', logo: L('glory-energy') },
          { name: 'Powergent Engineering ＆ Technologies', logo: POWERGENT },
          { name: 'CoreAxis Global Solutions', logo: L('coreaxis') },
        ],
      },
      {
        key: 'engineering',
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
        key: 'manufacturing',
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
        key: 'construction',
        companies: [
          { name: 'Dehu Projects ＆ Construction', logo: DEHU },
          { name: 'SR Engineers', logo: L('sr-engineers') },
          { name: 'GEM Projects ＆ Services', logo: L('gem') },
          { name: 'Powergent Projects ＆ Construction', logo: POWERGENT },
        ],
      },
      {
        key: 'om',
        companies: [
          { name: 'Radiant Engineering ＆ Services', logo: L('radiant') },
          { name: 'Latent Energy Solutions', logo: L('latent-energy') },
        ],
      },
      {
        key: 'external',
        companies: [
          { name: 'Third Eye Quality Inspection ＆ Services', logo: L('third-eye') },
          { name: 'Special Talent Services', logo: L('special-talent') },
        ],
      },
      {
        key: 'marketing',
        companies: [
          { name: 'GRV Engineering', logo: L('grv') },
          { name: 'SpectrOm Engineering ＆ Services', logo: L('spectrom') },
        ],
      },
    ],
  },
  {
    id: 'international',
    key: 'international',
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
  const { t, page } = useT();
  const c = page('partners');
  const [tab, setTab] = useState('all');
  const groups = tab === 'all' ? GROUPS : GROUPS.filter((g) => g.id === tab);
  const total = GROUPS.reduce((n, g) => n + countOf(g), 0);

  return (
    <>
      <PageHero
        title={t('about.partners')}
        lead={c.lead}
        image={img('2026/04/3.jpeg')}
        crumbs={[{ label: t('nav.about'), plain: true }, { label: t('about.partners') }]}
      />

      <section className="section">
        <div className="container split split--top">
          <SectionHead kicker={c.kicker} title={c.title} className="section-head--tight" />
          <Reveal effect="up">
            <p className="lead">{c.p1}</p>
            <p>{c.p2}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partners-label">
            <h2>{c.groupTitle}</h2>
            <p>{interpolate(c.groupCount, { count: total })}</p>
          </div>

          <div className="tabs" role="tablist" aria-label={c.tabsLabel}>
            <button type="button" role="tab" aria-selected={tab === 'all'} className={tab === 'all' ? 'is-active' : ''} onClick={() => setTab('all')}>
              {c.all} <span>{total}</span>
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
                {c[g.key]} <span>{countOf(g)}</span>
              </button>
            ))}
          </div>

          {groups.map((g) => (
            <div key={g.id} className="partner-group">
              {tab === 'all' && <h3 className="partner-group__title">{c[g.key]}</h3>}
              {g.sectors.map((s) => (
                <div key={s.key ?? s.title} className="partner-sector">
                  <h4 className="partner-sector__title">
                    {s.key ? c[s.key] : s.title} <span>{s.companies.length}</span>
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

      <CtaBand title={c.ctaTitle} text={c.ctaText} primary={{ label: c.ctaButton, to: '/contact' }} />
    </>
  );
}
