import { useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { ArrowRight, ChevronLeft, ChevronRight, Globe, Landmark, ShieldCheck, TrendingUp } from '../components/Icons';
import { CONTACT, img } from '../data/site';
import { interpolate, RichText, useT } from '../i18n';

// Text: career.* in src/i18n/pages; icons and photos are in the same order as the text there.
const WHY_ICONS = [Globe, Landmark, TrendingUp, ShieldCheck];
const LIFE = [img('2026/04/Untitled-design-13.png'), img('2026/04/3.jpeg'), img('2026/04/4.jpeg'), img('2026/04/1.jpeg')];
const TRAINING = [img('2026/04/c3.jpg'), img('2026/04/c5.jpg')];

function Carousel() {
  const { dir, page } = useT();
  const c = page('career');
  const sign = dir === 'rtl' ? -1 : 1; // right to left, scroll positions count down from 0
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = (i) => {
    const n = (i + LIFE.length) % LIFE.length;
    const track = trackRef.current;
    if (track) track.scrollTo({ left: track.clientWidth * n * sign, behavior: 'smooth' });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const onScroll = () => setIndex(Math.round(Math.abs(track.scrollLeft) / track.clientWidth));
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => goTo(index + 1), 4500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, dir]);

  return (
    <div className="carousel" aria-roledescription={c.carousel} aria-label={c.lifeKicker}>
      <div
        className="carousel__track"
        ref={trackRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goTo(index + sign);
          if (e.key === 'ArrowLeft') goTo(index - sign);
        }}
      >
        {LIFE.map((src, i) => (
          <figure key={src} aria-label={interpolate(c.slide, { n: i + 1, total: LIFE.length })}>
            <img src={src} alt={c.photos[i]} loading="lazy" />
          </figure>
        ))}
      </div>
      <div className="carousel__controls">
        <div className="carousel__dots">
          {LIFE.map((src, i) => (
            <button key={src} type="button" aria-label={interpolate(c.goToSlide, { n: i + 1 })} className={i === index ? 'is-active' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
        <div className="carousel__arrows">
          <button type="button" className="icon-btn" aria-label={c.prevSlide} onClick={() => goTo(index - 1)}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" className="icon-btn" aria-label={c.nextSlide} onClick={() => goTo(index + 1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Career() {
  const { t, page } = useT();
  const c = page('career');
  return (
    <>
      <PageHero
        title={
          <>
            {c.title1}
            <br />
            {c.title2}
          </>
        }
        lead={c.lead}
        image={img('2026/04/carrer-1.png')}
        crumbs={[{ label: t('nav.career') }]}
      >
        <Reveal effect="up" delay={160} style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a href="#why-tenaro" className="btn btn--light">
            {c.explore} <ArrowRight size={18} />
          </a>
          <a href={`mailto:${CONTACT.hrEmail}`} className="btn btn--ghost-light">
            {c.resume}
          </a>
        </Reveal>
      </PageHero>

      <section className="section" id="why-tenaro">
        <div className="container">
          <SectionHead kicker={c.whyKicker} title={c.whyTitle} />
          <div className="card-grid card-grid--4">
            {c.why.map((w, i) => (
              <Reveal key={w.title} effect="up" delay={i * 90} className="feature-card">
                <IconBadge icon={WHY_ICONS[i]} />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <Reveal effect="left">
            <SectionHead kicker={c.lifeKicker} title={c.lifeTitle} className="section-head--tight" />
            <p className="lead">{c.lifeText}</p>
          </Reveal>
          <Reveal effect="right">
            <Carousel />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container wll">
          <Reveal effect="left">
            <img src={img('2026/04/a.jpg')} alt="" loading="lazy" />
          </Reveal>
          <h2>
            <RichText text={c.wll} />
          </h2>
          <Reveal effect="right">
            <img src={img('2026/04/b.jpg')} alt="" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <SectionHead light kicker={c.trainingKicker} title={c.trainingTitle} />
          <div className="training">
            {c.training.map((card, i) => (
              <Reveal key={card.title} effect={i % 2 ? 'right' : 'left'} className="training-card">
                <img src={TRAINING[i]} alt="" loading="lazy" />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker={c.stepsKicker} title={c.stepsTitle} align="center" />
          <ol className="steps">
            {c.steps.map((s, i) => (
              <Reveal as="li" key={s.title} effect="up" delay={i * 110} className="step">
                <span className="step__n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={c.ctaTitle}
        text={interpolate(c.ctaText, { email: CONTACT.hrEmail })}
        primary={{ label: c.resume, href: `mailto:${CONTACT.hrEmail}` }}
      />
    </>
  );
}
