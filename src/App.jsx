import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { HAS_PROJECTS, SITE_URL } from './data/site';
import { COMPANY_PAGES, companyPath } from './data/companies';

// Home loads with the first visit; every other page is downloaded only when it is opened,
// so the first load is smaller. Each lazy page is a separate file in the build.
const CompanyProfile = lazy(() => import('./pages/CompanyProfile'));
const MissionVision = lazy(() => import('./pages/MissionVision'));
const OurLegacy = lazy(() => import('./pages/OurLegacy'));
const Management = lazy(() => import('./pages/Management'));
const Certifications = lazy(() => import('./pages/Certifications'));
const OurPartners = lazy(() => import('./pages/OurPartners'));
const OurGlobalPresence = lazy(() => import('./pages/OurGlobalPresence'));
const ProductsSolutions = lazy(() => import('./pages/ProductsSolutions'));
const Services = lazy(() => import('./pages/Services'));
const Projects = lazy(() => import('./pages/Projects'));
const Career = lazy(() => import('./pages/Career'));
const Contact = lazy(() => import('./pages/Contact'));
const CompanyPage = lazy(() => import('./pages/CompanyPage'));
const Disclaimer = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Disclaimer })));
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })));
import { useT } from './i18n';

// Path -> id; the page's title and description are meta.<id>.title / meta.<id>.description in src/i18n.
const PAGE_META = {
  '/': 'home',
  '/company-profile': 'companyProfile',
  '/mission-vision': 'missionVision',
  '/our-legacy': 'legacy',
  '/management': 'management',
  '/certifications': 'certifications',
  '/our-partners': 'partners',
  '/our-global-presence': 'globalPresence',
  // One page per company abroad: /our-global-presence/<slug> -> meta.<metaId>
  ...Object.fromEntries(Object.entries(COMPANY_PAGES).map(([slug, c]) => [companyPath(slug), c.metaId])),
  '/products-solutions': 'products',
  '/services': 'services',
  ...(HAS_PROJECTS ? { '/projects': 'projects' } : {}),
  '/career': 'career',
  '/contact': 'contact',
  '/disclaimer': 'disclaimer',
  '/privacy-policy': 'privacy',
};

// Create or update a <meta> (attr = 'name' | 'property') or the canonical <link> in <head>
function setHead(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (value == null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
const setMeta = (key, value, attr = 'name') => {
  const create = () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  };
  setHead(`meta[${attr}="${key}"]`, create, 'content', value);
};

function usePageSetup() {
  const { pathname } = useLocation();
  const { t } = useT();
  const clean = pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    // A new page opens at the top straight away, not by scrolling up through it
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  // Title, description and social tags; re-run when the language changes too
  useEffect(() => {
    const id = PAGE_META[clean] ?? 'notFound';
    const title = t('meta.titleTemplate', { title: t(`meta.${id}.title`) });
    const description = t(`meta.${id}.description`);
    const url = id === 'notFound' ? null : `${SITE_URL}${clean === '/' ? '/' : clean}`;

    document.title = title;
    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', url, 'property');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('robots', id === 'notFound' ? 'noindex' : null);
    setHead('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url);
  }, [clean, t]);
}

export default function App() {
  usePageSetup();
  return (
    <>
      <Header />
      <main id="content">
        {/* While a page file downloads, hold the space so the footer does not jump up */}
        <Suspense fallback={<div style={{ minHeight: "70vh" }} aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* The About Us page was removed; old links land on Company Profile */}
          <Route path="/about-us" element={<Navigate to="/company-profile" replace />} />
          <Route path="/company-profile" element={<CompanyProfile />} />
          <Route path="/mission-vision" element={<MissionVision />} />
          <Route path="/our-legacy" element={<OurLegacy />} />
          <Route path="/management" element={<Management />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/our-partners" element={<OurPartners />} />
          <Route path="/our-global-presence" element={<OurGlobalPresence />} />
          <Route path="/our-global-presence/:slug" element={<CompanyPage />} />
          <Route path="/products-solutions" element={<ProductsSolutions />} />
          <Route path="/services" element={<Services />} />
          {/* Only while there are case studies; otherwise /projects shows the 404 page */}
          {HAS_PROJECTS && <Route path="/projects" element={<Projects />} />}
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
