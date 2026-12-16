import { useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import { CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { ArrowRight, ChevronLeft, ChevronRight, Globe, Landmark, ShieldCheck, TrendingUp } from '../components/Icons';
import { CONTACT, img } from '../data/site';

const WHY = [
  { icon: Globe, title: 'Global Impact', text: 'Work on multi-sector EPC projects across India, the Middle East and Africa.' },
  { icon: Landmark, title: 'Deep-Rooted DNA', text: 'Benefit from the technical heritage of Dehu Engineering while working at modern speed.' },
  { icon: TrendingUp, title: 'Continuous Growth', text: 'Mentorship programs and hands-on exposure to cutting-edge MERN-stack project management tools.' },
  { icon: ShieldCheck, title: 'Integrity First', text: 'A culture built on transparency, precision and absolute project safety.' },
];

const LIFE = [
  { src: img('2026/04/Untitled-design-13.png'), alt: 'Industrial plant site' },
  { src: img('2026/04/3.jpeg'), alt: 'Boiler and process plant structure' },
  { src: img('2026/04/4.jpeg'), alt: 'Tenaro site work' },
  { src: img('2026/04/1.jpeg'), alt: 'Power plant structure' },
];

const STEPS = [
  { n: '1', title: 'Apply', text: 'Submit your CV via our portal.' },
  { n: '2', title: 'Connect', text: 'Technical & aptitude interview with the department head.' },
  { n: '3', title: 'Join', text: 'Onboarding and project orientation.' },
];

function Carousel() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = (i) => {
    const n = (i + LIFE.length) % LIFE.length;
    const track = trackRef.current;
    if (track) track.scrollTo({ left: track.clientWidth * n, behavior: 'smooth' });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const onScroll = () => setIndex(Math.round(track.scrollLeft / track.clientWidth));
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => goTo(index + 1), 4500);
    return () => clearInterval(t);
  }, [index]);

  return (
    <div className="carousel" aria-roledescription="carousel" aria-label="Life at Tenaro">
      <div
        className="carousel__track"
        ref={trackRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goTo(index + 1);
          if (e.key === 'ArrowLeft') goTo(index - 1);
        }}
      >
        {LIFE.map((l, i) => (
          <figure key={l.src} aria-label={`Slide ${i + 1} of ${LIFE.length}`}>
            <img src={l.src} alt={l.alt} loading="lazy" />
          </figure>
        ))}
      </div>
      <div className="carousel__controls">
        <div className="carousel__dots">
          {LIFE.map((l, i) => (
            <button key={l.src} type="button" aria-label={`Go to slide ${i + 1}`} className={i === index ? 'is-active' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
        <div className="carousel__arrows">
          <button type="button" className="icon-btn" aria-label="Previous slide" onClick={() => goTo(index - 1)}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" className="icon-btn" aria-label="Next slide" onClick={() => goTo(index + 1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Career() {
  return (
    <>
      <PageHero
        title={
          <>
            Innovate. Build.
            <br />
            Lead the Future.
          </>
        }
        lead="Join a legacy of engineering excellence. At Tenaro Global, we don’t just offer jobs; we offer the platform to engineer global change."
        image={img('2026/04/carrer-1.png')}
        crumbs={[{ label: 'Career' }]}
      >
        <Reveal effect="up" delay={160} style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a href="#why-tenaro" className="btn btn--light">
            Explore Openings <ArrowRight size={18} />
          </a>
          <a href={`mailto:${CONTACT.hrEmail}`} className="btn btn--ghost-light">
            Submit Your Resume
          </a>
        </Reveal>
      </PageHero>

      <section className="section" id="why-tenaro">
        <div className="container">
          <SectionHead kicker="Why Tenaro?" title="Why Build Your Career with Tenaro Global?" />
          <div className="card-grid card-grid--4">
            {WHY.map((w, i) => (
              <Reveal key={w.title} effect="up" delay={i * 90} className="feature-card">
                <IconBadge icon={w.icon} />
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
            <SectionHead kicker="Life at Tenaro" title="More Than Just Engineering." className="section-head--tight" />
            <p className="lead">
              Life at Tenaro is about collaboration. We celebrate milestones, encourage first-principles thinking and
              ensure a healthy work-life balance. Whether it’s a site celebration or a technical brainstorming session,
              you are part of a family.
            </p>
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
            Work <span>·</span> Live <span>·</span> Learn
          </h2>
          <Reveal effect="right">
            <img src={img('2026/04/b.jpg')} alt="" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <SectionHead light kicker="Training & Internships" title="Empowering Future Innovators." />
          <div className="training">
            <Reveal effect="left" className="training-card">
              <img src={img('2026/04/c3.jpg')} alt="" loading="lazy" />
              <h3>For Freshers</h3>
              <p>A three-month structured internship covering P&amp;IDs, project planning and site coordination.</p>
            </Reveal>
            <Reveal effect="right" className="training-card">
              <img src={img('2026/04/c5.jpg')} alt="" loading="lazy" />
              <h3>For Professionals</h3>
              <p>Advanced training in EPC execution and global strategic sourcing.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker="Hiring Process" title="Our Simple 3-Step Process" align="center" />
          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.n} effect="up" delay={i * 110} className="step">
                <span className="step__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Don't see a role that fits?"
        text={`We are always looking for passionate talent. Send your resume to our HR team at ${CONTACT.hrEmail} and we’ll reach out when the right opportunity arises.`}
        primary={{ label: 'Submit Your Resume', href: `mailto:${CONTACT.hrEmail}` }}
      />
    </>
  );
}
