import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { Checklist, CtaBand, IconBadge, PageHero, SectionHead } from '../components/ui';
import { ChevronLeft, ChevronRight, ClipboardCheck, Compass, Factory, HardHat, Layers, Package, Scale, Ship, Users, Wrench, Zap } from '../components/Icons';
import { img, publicUrl } from '../data/site';
import { interpolate, RichText, useT } from '../i18n';

// The nine capability verticals of the DEC 2026 company profile. Checklist items are the section headings
// of each vertical's page in the brochure; pictures are 1500 x 1500 px photos from the client.
// Text: products.verticals and products.models in src/i18n/pages, in the same order as here.
// `light`: pictures on a white background, without the dark fade; `whole`: not cropped on wide screens.
// `pos` moves the crop focus where the subject is off-centre (phones and tablets show a wide strip).
const cap = (name) => publicUrl(`/images/capabilities/${name}.jpg`);
const VERTICALS = [
  { image: cap('01-engineering-bim'), light: true, whole: true, icon: Compass },
  { image: cap('02-heavy-manufacturing'), light: true, icon: Factory },
  { image: cap('03-turnkey-epc-energy'), icon: Layers },
  { image: cap('04-civil-erection'), pos: '50% 85%', icon: HardHat },
  { image: cap('05-revamping-retrofits'), pos: '50% 60%', icon: Wrench },
  { image: cap('06-operations-maintenance'), pos: '50% 55%', icon: Zap },
  { image: cap('07-sourcing-logistics'), pos: '50% 16%', icon: Package },
  { image: cap('08-quality-ndt'), icon: ClipboardCheck },
  { image: cap('09-industrial-staffing'), pos: '50% 78%', icon: Users },
];

const MODEL_ICONS = [Layers, Scale, Ship];

const pad = (n) => String(n).padStart(2, '0');

// Tabs under the hero, one vertical shown at a time. The tab bar stays in view while scrolling;
// "Next" at the foot of each panel goes through the verticals one by one.
// A link such as /products-solutions#vertical-03 opens that vertical (used by the Home page cards).
const indexFromHash = (hash) => {
  const m = /^#vertical-(\d{1,2})$/.exec(hash || '');
  const n = m ? Number(m[1]) - 1 : -1;
  return n >= 0 && n < VERTICALS.length ? n : null;
};

function VerticalTabs() {
  const { dir, page } = useT();
  const c = page('products');
  const { hash } = useLocation();
  const [index, setIndex] = useState(() => indexFromHash(hash) ?? 0);
  // A new #vertical-NN link selects that vertical (adjusted during render, not in an effect)
  const [lastHash, setLastHash] = useState(hash);
  if (hash !== lastHash) {
    setLastHash(hash);
    const n = indexFromHash(hash);
    if (n != null) setIndex(n);
  }
  const count = VERTICALS.length;
  const tabRefs = useRef([]);
  const panelRef = useRef(null);

  // Arriving with a #vertical-NN link: select that vertical and open the page on it, with the tab bar
  // at the top of the screen and the vertical's panel below (hero scrolled out of view; the header hides
  // on the way down). The app scrolls to the top on every page change after this runs, so wait a moment,
  // then jump; a second jump after fonts settle keeps it exact.
  const navRef = useRef(null);
  useEffect(() => {
    const n = indexFromHash(hash);
    if (n == null) return undefined;
    const row = tabRefs.current[n]?.parentElement;
    const tab = tabRefs.current[n];
    if (row && tab) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    const jump = () => {
      // Measured from the end of the hero: the tab bar itself is sticky, so its own position moves.
      // 'instant', because 'auto' follows the site's smooth scrolling and would still be moving.
      const hero = navRef.current?.previousElementSibling;
      if (!hero) return;
      window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY, behavior: 'instant' });
    };
    const t1 = setTimeout(jump, 60);
    const t2 = setTimeout(jump, 400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [hash]);
  const v = { ...VERTICALS[index], ...c.verticals[index] };
  const prev = c.verticals[(index - 1 + count) % count];
  const next = c.verticals[(index + 1) % count];

  const show = (i, { focusTab = false, toPanel = false } = {}) => {
    const n = ((i % count) + count) % count;
    setIndex(n);
    const tab = tabRefs.current[n];
    tab?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    if (focusTab) tab?.focus();
    // From the foot of a long panel, bring the new panel's top back into view
    if (toPanel && panelRef.current && panelRef.current.getBoundingClientRect().top < 0) {
      panelRef.current.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="vtabs" ref={navRef} aria-label={c.tabsLabel}>
        <div
          className="container vtabs__inner"
          role="tablist"
          onKeyDown={(e) => {
            // The tabs run right to left in Arabic, so the arrow keys swap
            const step = dir === 'rtl' ? -1 : 1;
            if (e.key === 'ArrowRight') show(index + step, { focusTab: true });
            if (e.key === 'ArrowLeft') show(index - step, { focusTab: true });
          }}
        >
          {c.verticals.map((tab, i) => (
            <button
              key={tab.title}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`vtab-${i}`}
              aria-selected={i === index}
              aria-controls="vpanel"
              tabIndex={i === index ? 0 : -1}
              className={i === index ? 'is-active' : ''}
              onClick={() => show(i, { toPanel: true })}
            >
              <span className="vtabs__num">{pad(i + 1)}</span>
              {tab.short}
            </button>
          ))}
        </div>
      </nav>

      <section className="section vpanel-section">
        <div className="container">
          <article key={index} ref={panelRef} id="vpanel" role="tabpanel" aria-labelledby={`vtab-${index}`} className="vpanel">
            <div className={`vpanel__media ${v.light ? 'vpanel__media--light' : ''} ${v.whole ? 'vpanel__media--whole' : ''}`}>
              <img src={v.image} alt="" style={v.pos ? { objectPosition: v.pos } : undefined} />
              <span className="vpanel__bignum" aria-hidden="true">
                {pad(index + 1)}
              </span>
            </div>
            <div className="vpanel__body">
              <div className="vpanel__head">
                <IconBadge icon={v.icon} tone="solid" />
                <p className="vpanel__kicker">
                  <RichText text={c.vertical} vars={{ n: pad(index + 1), total: pad(count) }} />
                </p>
              </div>
              <h2 className="vpanel__title">{v.title}</h2>
              <p className="vpanel__sub">{v.sub}</p>
              <Checklist items={v.items} />
              <div className="vpanel__foot">
                <button type="button" className="vpanel__step" onClick={() => show(index - 1, { toPanel: true })}>
                  <ChevronLeft size={18} /> <span>{prev.short}</span>
                </button>
                <button type="button" className="btn btn--primary btn--sm vpanel__next" onClick={() => show(index + 1, { toPanel: true })}>
                  {interpolate(c.next, { name: next.short })} <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default function ProductsSolutions() {
  const { t, page } = useT();
  const c = page('products');
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        image={img('2026/04/ps1-1.png')}
        crumbs={[{ label: t('nav.products') }]}
      />

      <VerticalTabs />

      <section className="section section--soft">
        <div className="container">
          <SectionHead kicker={c.modelsKicker} title={c.modelsTitle} />
          <div className="card-grid card-grid--3">
            {c.models.map((m, i) => (
              <Reveal key={m.title} effect="up" delay={i * 100} className="feature-card">
                <IconBadge icon={MODEL_ICONS[i]} tone="solid" />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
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

      <CtaBand />
    </>
  );
}
