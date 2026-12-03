import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { ArrowUpRight, LinkedinIcon, QuoteMark, ShieldCheck, Target, Zap } from '../components/Icons';
import { ABOUT_MENU, img } from '../data/site';
import { LEADERSHIP } from '../data/international';
import { useT } from '../i18n';

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

// Leadership grid; renders nothing while LEADERSHIP is empty.
function Leadership() {
  const { t } = useT();
  if (!LEADERSHIP.length) return null;
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <SectionHead kicker={t('leaders.kicker')} title={t('leaders.title')} />
        <div className="leaders">
          {LEADERSHIP.map((p, i) => (
            <Reveal key={p.name} as="article" effect="up" delay={(i % 3) * 90} className="leader">
              <div className="leader__photo">
                {p.photo ? (
                  <img src={p.photo.src} alt={p.name} width={p.photo.width} height={p.photo.height} loading="lazy" />
                ) : (
                  <span aria-hidden="true">{initials(p.name)}</span>
                )}
              </div>
              <div className="leader__body">
                <h3>{p.name}</h3>
                <p className="leader__role">{p.role}</p>
                {p.bio && <p className="leader__bio">{p.bio}</p>}
                {p.linkedin && (
                  <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="leader__link" aria-label={t('leaders.linkedin', { name: p.name })}>
                    <LinkedinIcon size={16} /> LinkedIn
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    text: 'We do what we say, every time. Transparency is the bedrock of our global partnerships.',
  },
  {
    icon: Target,
    title: 'Precision',
    text: 'In engineering, the smallest detail matters. We prioritize accuracy in every design and weld.',
  },
  {
    icon: Zap,
    title: 'Agility',
    text: 'The world moves fast. We move faster, adapting to project challenges without losing momentum.',
  },
];

export default function AboutUs() {
  return (
    <>
      <PageHero
        title="The Evolution of Engineering Excellence."
        lead="Tenaro Global EPC Private Limited represents the strategic evolution of the Dehu Engineering Group."
        image={img('2026/04/i3.png')}
        crumbs={[{ label: 'About Us' }]}
      />

      <section className="section">
        <div className="container split">
          <Reveal effect="left">
            <SectionHead kicker="About Tenaro" title="From a domestic engineering venture to a global EPC powerhouse." className="section-head--tight" />
            <p className="lead">
              Tenaro Global EPC Private Limited represents the strategic evolution of the Dehu Engineering Group. What
              began as a focused domestic engineering venture has transformed into a multi-sector, global EPC
              powerhouse.
            </p>
            <p>
              By bridging our <strong>deep-rooted technical heritage</strong> with modern strategic trade solutions, we
              empower industries to move from concept to commissioning with unprecedented speed and precision.
            </p>
          </Reveal>
          <Reveal effect="right" className="split__media">
            <img src={img('2026/04/ab-1.png')} alt="Tenaro Global site team" loading="lazy" style={{ aspectRatio: '1 / 0.85' }} />
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal effect="up" className="quote-panel">
            <img className="quote-panel__bg" src={img('2026/04/i3.png')} alt="" loading="lazy" />
            <div className="quote-panel__grid">
              <div className="quote-panel__label">
                <QuoteMark size={48} />
                <h2>Message from the Managing Director</h2>
              </div>
              <blockquote>
                <p>
                  “In the world of EPC, precision is not a luxury, but a necessity. Tenaro believes that trust is
                  generated only through a combination of competence and speed. We don’t just build EPC projects around
                  the world, we build the trust that sustains global industry.”
                </p>
                <cite>
                  <span>
                    <strong>Rishi Kasiraj</strong>
                    Managing Director
                  </span>
                </cite>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      <Leadership />

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker="Our values" title="The Pillars of Our Practice" align="center" />
          <div className="pillars">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} effect="up" delay={i * 110} className="pillar">
                <IconBadge icon={p.icon} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead kicker="Explore" title="Get to know Tenaro" />
          <div className="page-links">
            {ABOUT_MENU.map((l, i) => (
              <Reveal key={l.to} effect="up" delay={i * 70} as={Link} to={l.to} className="page-link">
                <strong>{l.label}</strong>
                <span>{l.note}</span>
                <ArrowUpRight size={20} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
