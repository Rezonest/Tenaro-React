import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CtaBand, PageHero, SectionHead } from '../components/ui';
import { ArrowRight, CloseIcon, Globe } from '../components/Icons';
import Reveal from '../components/Reveal';
import { companyPath } from '../data/companies';
import { COMPANIES, LOCATIONS, LOGOS, REGIONS } from '../data/globalPresence';
import { DOT_COLS, DOT_LAT_TOP, DOT_ROWS, DOT_STEP } from '../data/worldDots';
import { img } from '../data/site';
import { Rich, useT } from '../i18n';

// "Our Global Presence" (its own tab in the main navigation): content and data from https://tenaroglobal.com/our-global-presence/.
// The live page draws its map with d3 + a CDN world atlas; here the site's own dotted world is used instead
// (no extra libraries, no network requests). Card positions match the live layout on the same 1752 × 897 stage.
// From 960px: company cards sit around the map, linked to their pins. Below: pins on the map, cards in a list.

const W = 1752;
const H = 897;
// Map area inside the stage (same box the live page fits its map into)
const BOX = { x0: 190, x1: 1360, y0: 165, y1: 755 };
const LAT_TOP = DOT_LAT_TOP + DOT_STEP / 2;
const LAT_SPAN = DOT_ROWS.length * DOT_STEP;
const MAP_W = BOX.x1 - BOX.x0;
const MAP_H = (MAP_W * LAT_SPAN) / 360;
const MAP_Y = BOX.y0 + (BOX.y1 - BOX.y0 - MAP_H) / 2;
const project = ([lon, lat]) => [BOX.x0 + ((lon + 180) / 360) * MAP_W, MAP_Y + ((LAT_TOP - lat) / LAT_SPAN) * MAP_H];

const SLIDE_FROM = { left: ['-140%', '0'], right: ['140%', '0'], top: ['0', '-160%'], bottom: ['0', '160%'] };
// On small screens these pins would cover each other, so they lean apart
const COMPACT_TILT = { lon: '-28deg', fra: '28deg', jax: '48deg', tor: '-12deg' };
const PIN_PATH = 'M0,0 C-7,-6 -11,-12 -11,-19 A11,11 0 1 1 11,-19 C11,-12 7,-6 0,0Z';

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches);
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return undefined;
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, [query]);
  return matches;
}

function CompanyLogo({ logo, alt, className }) {
  const l = LOGOS[logo];
  return <img src={l.src} alt={alt} width={l.width} height={l.height} loading="lazy" decoding="async" className={className} />;
}

export default function OurGlobalPresence() {
  const { t, page } = useT();
  const places = page('places');
  const stageRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const [openLoc, setOpenLoc] = useState(null);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  // Below 900px the cards move into a list, so the view crops to the map itself (bigger map, bigger pins)
  const compact = useMediaQuery('(max-width: 959px)');
  const viewBox = compact ? `${BOX.x0} ${MAP_Y.toFixed(1)} ${MAP_W} ${MAP_H.toFixed(1)}` : `0 0 ${W} ${H}`;

  const dotPath = useMemo(() => {
    const cell = MAP_W / DOT_COLS;
    let d = '';
    DOT_ROWS.forEach((row, r) => {
      const y = (MAP_Y + (r + 0.5) * cell).toFixed(1);
      for (let c = 0; c < row.length; c += 1) {
        if (row[c] === '1') d += `M${(BOX.x0 + (c + 0.5) * cell).toFixed(1)} ${y}h0`;
      }
    });
    return d;
  }, []);

  const pins = useMemo(() => Object.entries(LOCATIONS).map(([id, loc]) => ({ id, ...loc, xy: project(loc.ll) })), []);

  const lines = useMemo(
    () =>
      COMPANIES.map((c) => {
        const [px, py] = project(LOCATIONS[c.loc].ll);
        const ax = ((c.left + 7.5) / 100) * W; // card centre (cards are 15% wide)
        const ay = ((c.top + 6) / 100) * H;
        const ex = px;
        const ey = py - 19;
        const qx = (ax + ex) / 2 - (ey - ay) * 0.15;
        const qy = (ay + ey) / 2 + (ex - ax) * 0.15;
        return `M${ax.toFixed(1)},${ay.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
      }),
    []
  );

  // Start the entrance animation when the map scrolls into view; pause pulses while off-screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLive(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setLive(true);
        setPaused(!e.isIntersecting);
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Dialog: focus the close button on open; Esc closes; focus returns to what opened it
  useEffect(() => {
    if (!openLoc) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenLoc(null);
      if (e.key === 'Tab') {
        e.preventDefault(); // the close button is the only control in the dialog
        closeRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      triggerRef.current?.focus?.();
    };
  }, [openLoc]);

  const open = (id, e) => {
    triggerRef.current = e.currentTarget;
    setOpenLoc(id);
  };
  // Pins can sit closer together than a fingertip, so a click or tap opens the pin whose head is nearest to it
  const openNearest = (id, e) => {
    let best = id;
    let trigger = e.currentTarget;
    if (e.detail > 0) {
      let bestDist = Infinity;
      e.currentTarget.parentNode.querySelectorAll('.gp-pin').forEach((pin) => {
        const box = pin.querySelector('.gp-hole').getBoundingClientRect();
        const dist = Math.hypot(box.x + box.width / 2 - e.clientX, box.y + box.height / 2 - e.clientY);
        if (dist >= bestDist) return;
        bestDist = dist;
        best = pin.dataset.loc;
        trigger = pin;
      });
    }
    open(best, { currentTarget: trigger });
  };
  const pinKey = (id) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open(id, e);
    }
  };

  const openCompanies = openLoc ? COMPANIES.filter((c) => c.loc === openLoc) : [];

  return (
    <>
      <PageHero
        title={t('globalPresence.kicker')}
        image={img('2026/04/Untitled-design-15.png')}
        crumbs={[{ label: t('globalPresence.kicker') }]}
        compact
      />

      <section className="section gp-section">
        <div className="container">
          <SectionHead
            align="center"
            className="section-head--wide gp-head"
            kicker={t('globalPresence.kicker')}
            title={<Rich k="globalPresence.title" />}
            lead={t('globalPresence.lead')}
          />

          <div
            ref={stageRef}
            className={`gp-stage ${live ? 'is-live' : ''} ${paused ? 'is-paused' : ''}`}
            style={compact ? { aspectRatio: `${MAP_W} / ${MAP_H.toFixed(1)}` } : undefined}
          >
            <svg className="gp-svg" viewBox={viewBox} aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="gp-land" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3f92e6" />
                  <stop offset="1" stopColor="#0c52a6" />
                </linearGradient>
              </defs>
              <path d={dotPath} className="gp-land" />
              <g className="gp-lines">
                {lines.map((d, i) => (
                  <path key={COMPANIES[i].name} d={d} className="gp-line" pathLength="1" style={{ '--d': `${1 + i * 0.15}s` }} />
                ))}
              </g>
            </svg>

            {/* Pins: HTML-free SVG overlay so they stay crisp; keyboard and screen-reader accessible */}
            <svg className="gp-svg gp-svg--pins" viewBox={viewBox}>
              {pins.map((p, i) => (
                <g
                  key={p.id}
                  data-loc={p.id}
                  className="gp-pin"
                  transform={`translate(${p.xy[0].toFixed(1)} ${p.xy[1].toFixed(1)})`}
                  role="button"
                  tabIndex={0}
                  aria-label={t('globalPresence.pinLabel', { location: places[p.id] })}
                  style={{ '--d': `${1.6 + i * 0.15}s`, '--tilt': COMPACT_TILT[p.id] }}
                  onClick={(e) => openNearest(p.id, e)}
                  onKeyDown={pinKey(p.id)}
                >
                  <g className="gp-pin__shape">
                    <ellipse className="gp-ring" rx="9" ry="4" />
                    <g className="gp-pin__head">
                      <path className="gp-marker" d={PIN_PATH} />
                      <circle className="gp-hole" cy="-19" r="4" />
                      <circle className="gp-hit" cy="-12" r="22" />
                    </g>
                  </g>
                </g>
              ))}
            </svg>

            {/* Company cards around the map (960px and wider) */}
            {COMPANIES.map((c, i) => (
              <button
                key={c.name}
                type="button"
                className="gp-card"
                style={{
                  left: `${c.left}%`,
                  // The bottom row hangs from the map's lower edge, so a taller card grows upwards instead of being cut off
                  ...(c.from === 'bottom' ? { bottom: '2.5%' } : { top: `${c.top}%` }),
                  '--fx': SLIDE_FROM[c.from][0],
                  '--fy': SLIDE_FROM[c.from][1],
                  '--d': `${0.2 + i * 0.15}s`,
                }}
                onClick={(e) => open(c.loc, e)}
              >
                <span className="gp-card__body">
                  <span className="gp-card__logo">
                    <CompanyLogo logo={c.logo} alt="" />
                  </span>
                  <span className="gp-card__name">{c.name}</span>
                  <span className="gp-card__loc">{places[c.loc]}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Every company, grouped by region, with a link to its page or website (all screen sizes) */}
          <div className="gp-regions">
            <h3 className="gp-regions__title">{t('globalPresence.byRegion')}</h3>
            <div className="gp-regions__grid">
              {REGIONS.map((r, ri) => {
                const list = r.locs.flatMap((loc) => COMPANIES.filter((c) => c.loc === loc));
                return (
                  <Reveal key={r.id} effect="up" delay={ri * 80} className="gp-region">
                    <div className="gp-region__head">
                      <span className="gp-region__icon" aria-hidden="true">
                        <Globe size={20} />
                      </span>
                      <h4 className="gp-region__name">{t(`globalPresence.region.${r.id}`)}</h4>
                      <span className="gp-region__count">{t('globalPresence.companies', { count: list.length })}</span>
                    </div>
                    <ul className="gp-region__list">
                      {list.map((c) => {
                        const body = (
                          <>
                            <span className="gp-co__logo">
                              <CompanyLogo logo={c.logo} alt="" />
                            </span>
                            <span className="gp-co__text">
                              <span className="gp-co__name">{c.name}</span>
                              <span className="gp-co__city">{places[c.loc]}</span>
                            </span>
                          </>
                        );
                        return (
                          <li key={c.name}>
                            {c.page ? (
                              <Link to={companyPath(c.page)} className="gp-co gp-co--link">
                                {body}
                                <ArrowRight size={16} className="gp-co__arrow" />
                              </Link>
                            ) : c.site ? (
                              <a href={c.site} target="_blank" rel="noopener noreferrer" className="gp-co gp-co--link">
                                {body}
                                <span className="visually-hidden">{t('globalPresence.opensWebsite')}</span>
                                <ArrowRight size={16} className="gp-co__arrow" />
                              </a>
                            ) : (
                              <div className="gp-co">{body}</div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {openLoc && (
        <div className="gp-pop" onClick={(e) => e.target === e.currentTarget && setOpenLoc(null)}>
          <div className="gp-pop__box" role="dialog" aria-modal="true" aria-labelledby="gp-pop-title">
            <button ref={closeRef} type="button" className="gp-pop__close" aria-label={t('globalPresence.close')} onClick={() => setOpenLoc(null)}>
              <CloseIcon size={22} />
            </button>
            <h2 id="gp-pop-title" className="gp-pop__title">
              {places[openLoc]}
            </h2>
            {openCompanies.map((c) => (
              <div key={c.name} className="gp-pop__item">
                <CompanyLogo logo={c.logo} alt={c.name} />
                <div>
                  <div className="gp-pop__name">{c.name}</div>
                  <div className="gp-pop__city">{places[c.loc]}</div>
                  {c.page && (
                    <Link to={companyPath(c.page)} className="gp-pop__link">
                      {t('globalPresence.viewPage')} <ArrowRight size={16} />
                    </Link>
                  )}
                  {c.site && (
                    <a href={c.site} target="_blank" rel="noopener noreferrer" className="gp-pop__link">
                      {t('globalPresence.viewPage')} <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <CtaBand />
    </>
  );
}
