import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COMPANY, CONTACT, NAV, SOCIAL } from '../data/site';
import { LANGUAGES, useT } from '../i18n';
import { ArrowRight, ChevronDown, CloseIcon, Download, Globe, MailIcon, MenuIcon, PhoneIcon, SOCIAL_ICONS } from './Icons';

// The six languages as buttons. Each label is tagged with its own language so screen readers pronounce it correctly.
function LanguageList({ className = '', id, onSelect }) {
  const { t, lang, setLanguage } = useT();
  return (
    <ul className={`lang-switch ${className}`.trim()} id={id} aria-label={t('header.language')}>
      {Object.entries(LANGUAGES).map(([code, l]) => (
        <li key={code}>
          <button
            type="button"
            lang={l.tag}
            dir={l.dir}
            aria-current={lang === code ? 'true' : undefined}
            onClick={() => {
              setLanguage(code);
              onSelect?.();
            }}
          >
            {l.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

// Top bar: a button showing the current language, which opens the list
function LanguageMenu() {
  const { t, lang } = useT();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onScroll = () => setOpen(false);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [open]);

  return (
    <div
      className="lang-menu"
      ref={rootRef}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          close();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={buttonRef}
        className="lang-menu__button"
        aria-expanded={open}
        aria-controls="lang-menu-list"
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={15} />
        <span className="visually-hidden">{t('header.language')}: </span>
        <span lang={LANGUAGES[lang].tag}>{LANGUAGES[lang].label}</span>
        <ChevronDown size={14} />
      </button>
      {open && <LanguageList className="lang-switch--drop" id="lang-menu-list" onSelect={close} />}
    </div>
  );
}

export default function Header() {
  const { t } = useT();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [topbarH, setTopbarH] = useState(40);
  const { pathname } = useLocation();
  const subRef = useRef(null);
  const topbarRef = useRef(null);

  // Close the menus when the page changes (adjusted during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setSubOpen(false);
  }

  // Read scroll position at most once per frame. Scrolling down hides the header, scrolling up shows it again.
  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    const update = () => {
      frame = 0;
      // Clamped, so the bounce at the top or bottom of the page (iOS) does not count as a change of direction
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxY));
      setScrolled(y > 24);
      if (y < 120) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > 6) {
        const down = y > lastY;
        setHidden(down);
        if (down) setSubOpen(false);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The collapsed header slides up by the top bar's real height (it can wrap on small screens)
  useEffect(() => {
    const el = topbarRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => setTopbarH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Collapse by sliding the whole header up (transform, no page re-layout). Not while the mobile
  // drawer is open: a transformed header would trap the fixed drawer inside it.
  const collapsed = scrolled && !mobileOpen;
  const isHidden = hidden && !mobileOpen;

  // The tab bars on Products and Services sit below the header; they move to the top while it is hidden
  useEffect(() => {
    document.documentElement.classList.toggle('header-hidden', isHidden);
    return () => document.documentElement.classList.remove('header-hidden');
  }, [isHidden]);

  // Lock page scroll behind the mobile drawer; close it with Escape
  useEffect(() => {
    document.body.classList.toggle('no-scroll', mobileOpen);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSubOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // Close the desktop dropdown when clicking elsewhere
  useEffect(() => {
    if (!subOpen) return undefined;
    const onDown = (e) => {
      if (subRef.current && !subRef.current.contains(e.target)) setSubOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [subOpen]);

  // Already on Home: the link would change nothing, so scroll back to the top instead
  const onLogoClick = () => {
    if (pathname !== '/') return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' });
  };

  const isParentActive = (item) => item.children?.some((c) => c.to === pathname);

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${collapsed ? 'is-collapsed' : ''} ${isHidden ? 'is-hidden' : ''}`}
      onFocus={(e) => e.target.matches(':focus-visible') && setHidden(false)}
      style={{ '--topbar-h': `${topbarH}px` }}
    >
      <a href="#content" className="skip-link">
        {t('header.skipToContent')}
      </a>

      <div className="topbar" ref={topbarRef}>
        <div className="container topbar__inner">
          <div className="topbar__contact">
            <a href={CONTACT.phoneHref}>
              <PhoneIcon size={14} /> {CONTACT.phoneTopBar}
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <MailIcon size={14} /> {CONTACT.email}
            </a>
          </div>
          <div className="topbar__right">
            <LanguageMenu />
            <ul className="topbar__social">
              {SOCIAL.map((s) => {
                const Icon = SOCIAL_ICONS[s.name];
                return (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                      <Icon size={13} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="mainbar">
        <div className="container mainbar__inner">
          <Link to="/" className="brand" aria-label={t('header.homeLink', { name: COMPANY.name })} onClick={onLogoClick}>
            <img src={COMPANY.logo} alt={COMPANY.name} className="brand__logo" width="900" height="270" />
          </Link>

          <nav className={`primary-nav ${mobileOpen ? 'is-open' : ''}`} aria-label={t('header.primaryNav')}>
            <div className="primary-nav__head">
              <span>{t('header.menu')}</span>
              <button type="button" className="icon-btn" aria-label={t('header.closeMenu')} onClick={() => setMobileOpen(false)}>
                <CloseIcon size={22} />
              </button>
            </div>
            <ul className="primary-nav__list">
              {NAV.map((item) =>
                item.children ? (
                  <li
                    key={item.id}
                    ref={subRef}
                    className={`has-sub ${subOpen ? 'is-open' : ''}`}
                    onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setSubOpen(true)}
                    onMouseLeave={() => window.matchMedia('(hover: hover)').matches && setSubOpen(false)}
                  >
                    {/* A menu-only tab: the label itself opens the sub-menu */}
                    <button
                      type="button"
                      className={`nav-link nav-link--menu ${isParentActive(item) ? 'active' : ''}`}
                      aria-expanded={subOpen}
                      aria-controls={`sub-${item.id}`}
                      onClick={() => setSubOpen((v) => !v)}
                    >
                      {t(item.labelKey)}
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                    <div className="sub-menu" id={`sub-${item.id}`}>
                      <ul>
                        {item.children.map((c) => (
                          <li key={c.to}>
                            <NavLink to={c.to} className="sub-link">
                              <strong>{t(c.labelKey)}</strong>
                              <span>{t(c.noteKey)}</span>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.to}>
                    <NavLink to={item.to} end className="nav-link">
                      {t(item.labelKey)}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
            <div className="primary-nav__foot">
              <Link to="/contact#downloads" className="btn btn--outline" onClick={() => setMobileOpen(false)}>
                <Download size={18} /> {t('common.brochure')}
              </Link>
              <Link to="/contact" className="btn btn--primary">
                {t('common.submitEnquiry')} <ArrowRight size={18} />
              </Link>
              <a href={CONTACT.phoneHref} className="primary-nav__phone">
                <PhoneIcon size={16} /> {CONTACT.phoneDisplay}
              </a>
              <LanguageList className="lang-switch--menu" />
            </div>
          </nav>

          <div className="mainbar__actions">
            {/* Opens the Downloads cards on the Contact page */}
            <Link
              to="/contact#downloads"
              className="btn btn--outline btn--sm mainbar__brochure"
              aria-label={t('common.brochure')}
            >
              <Download size={16} /> <span className="mainbar__brochure-label" aria-hidden="true">{t('common.brochure')}</span>
            </Link>
            <Link to="/contact" className="btn btn--primary btn--sm">
              {t('header.enquireNow')}
            </Link>
          </div>

          <button
            type="button"
            className="menu-toggle icon-btn"
            aria-label={t('header.openMenu')}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon size={24} />
          </button>
        </div>
      </div>
      <div className={`nav-scrim ${mobileOpen ? 'is-open' : ''}`} onClick={() => setMobileOpen(false)} aria-hidden="true" />
    </header>
  );
}
