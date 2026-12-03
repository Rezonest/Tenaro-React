import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DOT_COLS, DOT_LAT_TOP, DOT_ROWS, DOT_STEP } from '../data/worldDots';
import { HQ, REGIONS, REGIONAL_VIEW_BOUNDS, REGIONAL_VIEW_REGIONS } from '../data/markets';
import { REGION_DETAILS } from '../data/international';
import { useT } from '../i18n';
import { ArrowRight, CloseIcon } from './Icons';

// Animated "Global Presence" map.
// A dotted world (no network requests, no map library) with trade routes that draw out
// from the Pune head office, pulses travelling along each route and clickable markers.
// Choosing a region (filter, marker or list) opens its detail panel; Esc closes it and returns focus.
// On phones the map can zoom between the world and an India–Middle East–Africa view.

const W = 1200;
const LAT_TOP = DOT_LAT_TOP + DOT_STEP / 2;
const LAT_SPAN = DOT_ROWS.length * DOT_STEP;
const H = (W * LAT_SPAN) / 360;
const project = (lon, lat) => [((lon + 180) / 360) * W, ((LAT_TOP - lat) / LAT_SPAN) * H];

const WORLD_VB = [0, 0, W, H];
const REGIONAL_VB = (() => {
  const [x1, y1] = project(REGIONAL_VIEW_BOUNDS.west, REGIONAL_VIEW_BOUNDS.north);
  const [x2, y2] = project(REGIONAL_VIEW_BOUNDS.east, REGIONAL_VIEW_BOUNDS.south);
  return [x1, y1, x2 - x1, y2 - y1];
})();
const ZOOM_MS = 650;

const TOTAL = REGIONS.reduce((n, r) => n + r.places.length, 0);
const DETAILS = Object.fromEntries(REGION_DETAILS.map((d) => [d.region, d]));

function arcPath([x1, y1], [x2, y2]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  let nx = -dy / dist;
  let ny = dx / dist;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const lift = Math.min(dist * 0.32, 230);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(mx + nx * lift).toFixed(1)} ${(my + ny * lift).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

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

// Tween the SVG viewBox (an attribute CSS cannot transition) with requestAnimationFrame.
function useAnimatedViewBox(target, instant) {
  const [vb, setVb] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const from = current.current;
    if (instant || from.every((v, i) => v === target[i])) {
      current.current = target;
      setVb(target);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / ZOOM_MS);
      const e = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
      const next = p === 1 ? target : from.map((v, i) => v + (target[i] - v) * e);
      current.current = next;
      setVb(next);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, instant]);
  return vb;
}

export default function WorldMap() {
  const { t } = useT();
  const placeName = (p) => t(`map.country.${p.code}`);
  const regionName = (id) => t(`map.region.${id}`);

  const wrapRef = useRef(null);
  const svgRef = useRef(null);
  const markerRefs = useRef({});
  const triggerRef = useRef(null);
  const headingRefs = useRef({});
  const focusIntent = useRef(null); // 'panel' | 'trigger' | null, handled after the render that shows/hides a panel

  const [live, setLive] = useState(false);
  const [region, setRegion] = useState('all');
  const [hover, setHover] = useState(null);
  const [picked, setPicked] = useState(null);
  const [view, setView] = useState('regional');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  const regional = isMobile && view === 'regional';
  const vb = useAnimatedViewBox(regional ? REGIONAL_VB : WORLD_VB, reduced);
  const zoomed = vb[2] < W - 0.5;

  // Land dots as one path of zero-length segments with round caps: light and crisp at any size
  const dotPath = useMemo(() => {
    const cell = W / DOT_COLS;
    let d = '';
    DOT_ROWS.forEach((row, r) => {
      const y = ((r + 0.5) * cell).toFixed(1);
      for (let c = 0; c < row.length; c += 1) {
        if (row[c] === '1') d += `M${((c + 0.5) * cell).toFixed(1)} ${y}h0`;
      }
    });
    return d;
  }, []);

  const hq = useMemo(() => project(HQ.lon, HQ.lat), []);

  const routes = useMemo(() => {
    let i = 0;
    return REGIONS.flatMap((r) =>
      r.places.map((p) => {
        const to = project(p.lon, p.lat);
        const route = { ...p, region: r.id, x: to[0], y: to[1], d: arcPath(hq, to), i };
        i += 1;
        return route;
      })
    );
  }, [hq]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLive(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLive(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pause all map animation (CSS rings and SVG comets) while it is off-screen or the tab is hidden
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    let visible = true;
    const apply = () => setPaused(!visible || document.visibilityState === 'hidden');
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      apply();
    });
    io.observe(el);
    document.addEventListener('visibilitychange', apply);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', apply);
    };
  }, []);
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg?.pauseAnimations) return;
    if (paused) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);

  // Nearest-marker hover for mouse: measured at most once per animation frame
  const hoverFrame = useRef(0);
  const lastPointer = useRef(null);
  useEffect(() => () => cancelAnimationFrame(hoverFrame.current), []);

  // Move focus once the panel is visible (inert removed), or back to the trigger once it is closed
  useEffect(() => {
    const intent = focusIntent.current;
    focusIntent.current = null;
    if (intent === 'panel' && region !== 'all') headingRefs.current[region]?.focus();
    if (intent === 'trigger' && region === 'all') {
      const el = triggerRef.current;
      if (el?.isConnected) el.focus();
      triggerRef.current = null;
    }
  }, [region]);

  const openRegion = (id, placeId, trigger) => {
    triggerRef.current = trigger ?? null;
    focusIntent.current = 'panel';
    setRegion(id);
    setPicked(placeId ?? null);
    if (regional && !REGIONAL_VIEW_REGIONS.includes(id)) setView('world');
    if (id === region) {
      // Already open: no re-render of the panel, so focus it now
      focusIntent.current = null;
      headingRefs.current[id]?.focus();
    }
  };

  const showAll = () => {
    setRegion('all');
    setPicked(null);
  };

  const closePanel = () => {
    focusIntent.current = 'trigger';
    setRegion('all');
    setPicked(null);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && region !== 'all') {
      e.stopPropagation();
      closePanel();
    }
  };

  const activate = (e, route) => {
    if (e.type === 'keydown') {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
    }
    openRegion(route.region, route.name, e.currentTarget);
  };

  // Markers sit close together (e.g. UAE / Oman), so their own hit circles stay small and never cover a
  // neighbour's dot. A transparent layer underneath picks the nearest marker within NEAR_PX for
  // clicks, taps and mouse hover, keeping targets generous without overlap.
  const NEAR_PX = 24;
  const nearest = (e) => {
    const ctm = svgRef.current?.getScreenCTM();
    if (!ctm) return null;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    let best = null;
    let bestDist = Infinity;
    routes.forEach((r) => {
      const dist = Math.hypot(r.x - pt.x, r.y - pt.y) * ctm.a;
      if (dist < bestDist) {
        bestDist = dist;
        best = r;
      }
    });
    return bestDist <= NEAR_PX ? best : null;
  };

  const isOn = (r) => region === 'all' || r.region === region;
  const isHot = (r) => hover === r.name || picked === r.name;
  const labelFor = routes.find((r) => r.name === (hover ?? picked));

  // Position HTML labels relative to the current (possibly animating) viewBox
  const place = (x, y) => {
    const px = (x - vb[0]) / vb[2];
    const py = (y - vb[1]) / vb[3];
    return { px, py, inside: px >= 0 && px <= 1 && py >= 0 && py <= 1, style: { left: `${px * 100}%`, top: `${py * 100}%` } };
  };
  const hqPos = place(hq[0], hq[1]);
  const labelPos = labelFor && place(labelFor.x, labelFor.y);

  const listButtonProps = (r) => ({
    type: 'button',
    className: isHot(r) ? 'is-hot' : '',
    onMouseEnter: () => setHover(r.name),
    onMouseLeave: () => setHover(null),
    onFocus: () => setHover(r.name),
    onBlur: () => setHover(null),
  });

  return (
    <div
      className={`wm ${live || reduced ? 'is-live' : ''} ${reduced ? 'is-reduced' : ''} ${zoomed ? 'is-zoomed' : ''} ${region !== 'all' ? 'has-panel' : ''} ${paused ? 'is-paused' : ''}`}
      ref={wrapRef}
      onKeyDown={onKeyDown}
    >
      {isMobile && (
        <div className="wm__views" role="group" aria-label={t('map.viewGroup')}>
          <button type="button" aria-pressed={view === 'regional'} onClick={() => setView('regional')}>
            {t('map.view.regional')}
          </button>
          <button type="button" aria-pressed={view === 'world'} onClick={() => setView('world')}>
            {t('map.view.world')}
          </button>
        </div>
      )}

      <div className="wm__stage">
        <svg
          ref={svgRef}
          className="wm__svg"
          viewBox={vb.map((v) => v.toFixed(1)).join(' ')}
          role="img"
          aria-label={t('map.aria', { count: TOTAL })}
        >
          <defs>
            <radialGradient id="wm-glow">
              <stop offset="0%" stopColor="#5cb3ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#5cb3ff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="wm-arc" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
              <stop offset="0%" stopColor="#7cc4ff" />
              <stop offset="100%" stopColor="#d6ecff" />
            </linearGradient>
          </defs>

          <path d={dotPath} className="wm__land" />

          {/* soft light pools under every active location */}
          {routes.map((r) => (
            <circle key={`g-${r.name}`} cx={r.x} cy={r.y} r="26" fill="url(#wm-glow)" className={`wm__pool ${isOn(r) ? '' : 'is-dim'}`} />
          ))}
          <circle cx={hq[0]} cy={hq[1]} r="46" fill="url(#wm-glow)" />

          {/* routes */}
          {routes.map((r) => (
            <g key={`a-${r.name}`} className={`wm__route ${isOn(r) ? '' : 'is-dim'} ${isHot(r) ? 'is-hot' : ''}`}>
              <path d={r.d} className="wm__arc-glow" pathLength="1" style={{ '--d': `${r.i * 140}ms` }} />
              <path d={r.d} className="wm__arc" pathLength="1" style={{ '--d': `${r.i * 140}ms` }} />
              {live && !reduced && isOn(r) && (
                <circle r="3.2" className="wm__comet">
                  <animateMotion dur={`${2.6 + (r.i % 4) * 0.45}s`} begin={`${1.4 + r.i * 0.14}s`} repeatCount="indefinite" path={r.d} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
                </circle>
              )}
            </g>
          ))}

          {/* nearest-marker picking for pointer input (keyboard users focus the markers directly) */}
          <rect
            className={`wm__hitzone ${hover ? 'is-near' : ''}`}
            x={vb[0]}
            y={vb[1]}
            width={vb[2]}
            height={vb[3]}
            fill="transparent"
            aria-hidden="true"
            onClick={(e) => {
              const r = nearest(e);
              if (r) openRegion(r.region, r.name, markerRefs.current[r.name]);
            }}
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse') return;
              lastPointer.current = { clientX: e.clientX, clientY: e.clientY };
              if (hoverFrame.current) return;
              hoverFrame.current = requestAnimationFrame(() => {
                hoverFrame.current = 0;
                if (lastPointer.current) setHover(nearest(lastPointer.current)?.name ?? null);
              });
            }}
            onPointerLeave={() => {
              lastPointer.current = null;
              setHover(null);
            }}
          />

          {/* markers: click, tap, Enter or Space opens the region panel */}
          {routes.map((r) => (
            <g
              key={`m-${r.name}`}
              ref={(el) => {
                markerRefs.current[r.name] = el;
              }}
              className={`wm__marker ${isOn(r) ? '' : 'is-dim'} ${isHot(r) ? 'is-hot' : ''}`}
              transform={`translate(${r.x.toFixed(1)} ${r.y.toFixed(1)})`}
              style={{ '--d': `${r.i * 140 + 900}ms` }}
              tabIndex={0}
              role="button"
              aria-label={`${placeName(r)}${r.note ? `, ${r.note}` : ''} (${regionName(r.region)})`}
              aria-controls={`wm-panel-${r.region}`}
              onClick={(e) => activate(e, r)}
              onKeyDown={(e) => activate(e, r)}
              onMouseEnter={() => setHover(r.name)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(r.name)}
              onBlur={() => setHover(null)}
            >
              <circle r="13" className="wm__focus" />
              <circle r="8" className="wm__hit" />
              <circle r="9" className="wm__ring" />
              <circle r="4.2" className="wm__dot" />
            </g>
          ))}

          {/* head office */}
          <g className="wm__hq" transform={`translate(${hq[0].toFixed(1)} ${hq[1].toFixed(1)})`}>
            <circle r="10" className="wm__hq-ring" />
            <circle r="10" className="wm__hq-ring wm__hq-ring--late" />
            <circle r="7.5" className="wm__hq-core" />
            <circle r="3" fill="#0a1f44" />
          </g>
        </svg>

        {/* HTML labels keep a readable size at every screen width; near the right edge they flip to the left */}
        {hqPos.inside && (
          <span className={`wm__label wm__label--hq ${hqPos.px > 0.8 ? 'wm__label--flip' : ''}`} style={hqPos.style}>
            <strong>{t('map.hq.name')}</strong> {t('map.hq.note')}
          </span>
        )}
        {labelFor && labelPos.inside && (
          <span key={`l-${labelFor.name}`} className={`wm__label ${labelPos.px > 0.8 ? 'wm__label--flip' : ''}`} style={labelPos.style}>
            <strong>{placeName(labelFor)}</strong>
            {labelFor.note ? ` ${labelFor.note}` : ` ${regionName(labelFor.region)}`}
          </span>
        )}
      </div>

      <div className="wm__filters" role="group" aria-label={t('map.filterGroup')}>
        <button type="button" className={region === 'all' ? 'is-active' : ''} aria-pressed={region === 'all'} onClick={showAll}>
          {t('map.allRegions')} <span>{TOTAL}</span>
        </button>
        {REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            className={region === r.id ? 'is-active' : ''}
            aria-pressed={region === r.id}
            aria-controls={`wm-panel-${r.id}`}
            onClick={(e) => openRegion(r.id, null, e.currentTarget)}
          >
            {regionName(r.id)} <span>{r.places.length}</span>
          </button>
        ))}
      </div>

      {/* Every card shares one grid cell, so the deck is always as tall as its tallest card: no layout jump */}
      <div className="wm__deck">
        <div className={`wm__card ${region === 'all' ? 'is-open' : ''}`} inert={region !== 'all'}>
          <p className="wm__hint">{t('map.panel.hint')}</p>
          <ul className="wm__places" aria-label={t('map.allLocations')}>
            {routes.map((r) => (
              <li key={`p-${r.name}`}>
                <button {...listButtonProps(r)} aria-controls={`wm-panel-${r.region}`} onClick={(e) => openRegion(r.region, r.name, e.currentTarget)}>
                  <i aria-hidden="true" />
                  {placeName(r)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {REGIONS.map((reg) => {
          const open = region === reg.id;
          const details = DETAILS[reg.id];
          const titleId = `wm-panel-${reg.id}-title`;
          return (
            <section
              key={reg.id}
              id={`wm-panel-${reg.id}`}
              className={`wm__card wm__card--region ${open ? 'is-open' : ''}`}
              aria-labelledby={titleId}
              inert={!open}
            >
              <div className="wm__card-head">
                <div>
                  <p className="wm__kicker">{t('map.panel.kicker')}</p>
                  <h3
                    id={titleId}
                    tabIndex={-1}
                    ref={(el) => {
                      headingRefs.current[reg.id] = el;
                    }}
                  >
                    {regionName(reg.id)}
                  </h3>
                </div>
                <button type="button" className="wm__close" aria-label={t('map.panel.close')} onClick={closePanel}>
                  <CloseIcon size={18} />
                </button>
              </div>

              <h4 className="wm__sub">{t('map.panel.countries')}</h4>
              <ul className="wm__places wm__places--panel">
                {routes
                  .filter((r) => r.region === reg.id)
                  .map((r) => (
                    <li key={`c-${r.name}`}>
                      <button {...listButtonProps(r)} aria-pressed={picked === r.name} onClick={() => setPicked(r.name)}>
                        <i aria-hidden="true" />
                        <span>
                          {placeName(r)}
                          {r.note && <small>{t('map.panel.partner', { name: r.note })}</small>}
                        </span>
                      </button>
                    </li>
                  ))}
              </ul>

              {details?.sectorKeys?.length > 0 && (
                <>
                  <h4 className="wm__sub">{t('map.panel.sectors')}</h4>
                  <ul className="wm__chips">
                    {details.sectorKeys.map((k) => (
                      <li key={k}>{t(k)}</li>
                    ))}
                  </ul>
                </>
              )}
              {details?.scopes?.length > 0 && (
                <>
                  <h4 className="wm__sub">{t('map.panel.scope')}</h4>
                  <ul className="wm__chips">
                    {details.scopes.map((s) => (
                      <li key={s}>{t(`scope.${s}`)}</li>
                    ))}
                  </ul>
                </>
              )}

              <Link to="/contact" state={{ region: reg.id }} className="btn btn--light btn--sm wm__cta">
                {t('map.panel.cta')} <ArrowRight size={16} />
              </Link>
            </section>
          );
        })}
      </div>
    </div>
  );
}
