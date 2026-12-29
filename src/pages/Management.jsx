import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { Leaf, Scale, ShieldCheck, Target } from '../components/Icons';
import { img, publicUrl } from '../data/site';
import { RichText, useT } from '../i18n';

// Names are the same in every language; role and text come from management.leaders in
// src/i18n/pages, in the same order. Portraits are 4:5.
const LEADERS = [
  { id: 'chairman', name: 'Kasiraj Ganapathy', photo: publicUrl('/images/management/kasiraj-ganapathy.jpg'), width: 742, height: 928 },
  { id: 'managing-director', name: 'Rishi Kasiraj', photo: publicUrl('/images/management/rishi-kasiraj.jpg'), width: 336, height: 420 },
];

// Icons for the three values, in the same order as management.values
const VALUE_ICONS = [ShieldCheck, Scale, Leaf];

export default function Management() {
  const { t, page } = useT();
  const c = page('management');
  return (
    <>
      <PageHero
        title={t('about.management')}
        lead={c.lead}
        image={img('2026/04/Untitled-design-13.png')}
        crumbs={[{ label: t('nav.about'), plain: true }, { label: t('about.management') }]}
      />

      <section className="section">
        <div className="container mg-intro">
          <Reveal as="p" effect="up" className="mg-intro__main">
            {c.p1}
          </Reveal>
          <Reveal as="p" effect="up" delay={140} className="mg-intro__side">
            {c.p2}
          </Reveal>
        </div>
      </section>

      <section className="section section--soft mg-leaders">
        <div className="container">
          {LEADERS.map((l, i) => {
            const p = c.leaders[i];
            return (
              <article key={l.id} className="mg-leader" aria-labelledby={`mg-${l.id}`}>
                {/* The photo wipes open, then settles from a slight zoom */}
                <Reveal effect="fade" className="mg-leader__media">
                  <figure className="mg-leader__photo">
                    <img src={l.photo} alt={`${l.name}, ${p.role}`} width={l.width} height={l.height} />
                  </figure>
                </Reveal>
                <div className="mg-leader__body">
                  <Reveal effect="up">
                    <p className="mg-leader__role">{p.role}</p>
                    <h2 id={`mg-${l.id}`} className="mg-leader__name">
                      <bdi>{l.name}</bdi>
                    </h2>
                  </Reveal>
                  {p.text.map((para, n) => (
                    <Reveal key={para} as="p" effect="up" delay={100 + n * 90}>
                      {para}
                    </Reveal>
                  ))}
                  {p.vision && (
                    <Reveal effect="up" delay={280} className="mg-leader__vision">
                      <Target size={24} />
                      <p>{p.vision}</p>
                    </Reveal>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section--navy mg-values">
        <div className="container">
          <div className="mg-values__head">
            <SectionHead light title={c.valuesTitle} className="section-head--tight" />
            <Reveal effect="up" delay={100}>
              <p>{c.valuesText}</p>
              <p className="mg-values__intro">{c.valuesIntro}</p>
            </Reveal>
          </div>
          <ul className="mg-values__grid">
            {c.values.map((v, i) => (
              <Reveal key={v.title} as="li" effect="up" delay={i * 130} className="mg-value">
                <IconBadge icon={VALUE_ICONS[i]} tone="glass" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </ul>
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

      <CtaBand />
    </>
  );
}
