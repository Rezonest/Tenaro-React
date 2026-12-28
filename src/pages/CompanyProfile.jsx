import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { CheckCircle, ClipboardCheck, Compass, Globe, HardHat, Package, TrendingUp } from '../components/Icons';
import { img } from '../data/site';
import { RichText, useT } from '../i18n';

// Icons for the "Scope of Operations" cards, in the same order as profile.scope in src/i18n/pages
const SCOPE_ICONS = [HardHat, Package, ClipboardCheck, Globe];

export default function CompanyProfile() {
  const { t, page } = useT();
  const c = page('profile');
  return (
    <>
      <PageHero
        title={t('about.companyProfile')}
        lead={c.lead}
        image={img('2026/04/Untitled-design-15.png')}
        crumbs={[{ label: t('nav.about'), plain: true }, { label: t('about.companyProfile') }]}
      />

      <section className="section">
        <div className="container split split--top">
          <Reveal effect="left">
            <SectionHead kicker={c.overview} title="Tenaro Global EPC Private Limited" className="section-head--tight" />
          </Reveal>
          <Reveal effect="right">
            <p className="lead">{c.p1}</p>
            <p>{c.p2}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker={c.scopeKicker} title={c.scopeTitle} />
          <div className="card-grid card-grid--4">
            {c.scope.map((s, i) => (
              <Reveal key={s.title} effect="up" delay={i * 90} className="feature-card">
                <IconBadge icon={SCOPE_ICONS[i]} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <SectionHead light kicker={c.strengthsKicker} title={c.strengthsTitle} />
          <div className="strengths">
            {c.strengths.map((s, i) => (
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
              <RichText text={c.statement} />
            </h2>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <Reveal effect="left" className="split__media">
            <img src={img('2026/04/1.jpeg')} alt={c.imageAlt} loading="lazy" style={{ aspectRatio: '16 / 10' }} />
          </Reveal>
          <Reveal effect="right">
            <SectionHead kicker={c.aheadKicker} title={c.aheadTitle} className="section-head--tight" />
            <p className="lead">{c.aheadText}</p>
            <ul className="chips" style={{ marginTop: 24 }}>
              <li>
                <TrendingUp size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                {c.aheadChips[0]}
              </li>
              <li>
                <Compass size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                {c.aheadChips[1]}
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
