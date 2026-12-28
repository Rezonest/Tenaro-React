import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { Atom, Award, CheckCircle, Droplet, Factory, Flame, Layers, Leaf, Lightbulb, LinkIcon, Refresh, ShieldCheck, Wrench, Zap } from '../components/Icons';
import { img, publicUrl } from '../data/site';
import { useT } from '../i18n';

// Icons, in the same order as legacy.sectors and legacy.caps in src/i18n/pages
const SECTOR_ICONS = [Zap, Leaf, Droplet, Flame, Factory, Refresh, Layers, Wrench, ShieldCheck, Atom];
const CAPABILITY_ICONS = [Award, LinkIcon, Factory, Lightbulb, Leaf];

export default function OurLegacy() {
  const { t, page } = useT();
  const c = page('legacy');
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        image={img('2026/06/legacy-bg.png')}
        crumbs={[{ label: t('nav.about'), plain: true }, { label: t('about.legacy') }]}
        above={
          // Dehu and Tenaro slide in from either side and meet with a flash (once, on load)
          <div className="merge" role="group" aria-label={c.mergeLabel}>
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
            <SectionHead kicker={c.evoKicker} title={c.evoTitle} className="section-head--tight" />
            <p className="lead">{c.evo1}</p>
            <p>{c.evo2}</p>
          </Reveal>
          <Reveal effect="right">
            <SectionHead kicker={c.ecoKicker} title={c.ecoTitle} className="section-head--tight" />
            <p>{c.ecoText}</p>
            <ul className="eco-list">
              {c.eco.map((e) => (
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
            {c.sectorsIntro}
          </Reveal>
          <Reveal as="ul" effect="up" delay={80} className="sector-list">
            {c.sectors.map((label, i) => {
              const Icon = SECTOR_ICONS[i];
              return (
              <li key={label}>
                <span className="sector-list__icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                {label}
              </li>
              );
            })}
          </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker={c.capsKicker} title={c.capsTitle} />
          <div className="card-grid card-grid--5">
            {c.caps.map((cap, i) => (
              <Reveal key={cap.title} effect="up" delay={(i % 3) * 90} className="feature-card">
                <IconBadge icon={CAPABILITY_ICONS[i]} />
                <h3>{cap.title}</h3>
                <p>{cap.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
