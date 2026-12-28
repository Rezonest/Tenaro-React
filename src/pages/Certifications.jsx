import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import { CtaBand, PageHero, SectionHead } from '../components/ui';
import { CloseIcon, ZoomIn } from '../components/Icons';
import { img } from '../data/site';
import { interpolate, useT } from '../i18n';

// Scanned certificates (the standard code is used for the image's alt text and the zoom button label).
const CERTS = [
  { src: img('2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-QMS-1.png'), code: 'ISO 9001:2015' },
  { src: img('2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-EMS-1.png'), code: 'ISO 14001:2015' },
  { src: img('2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-OHSMS-1.png'), code: 'ISO 45001:2018' },
];

export default function Certifications() {
  const { t, page } = useT();
  const c = page('certs');
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (!zoom) return undefined;
    const onKey = (e) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        image={img('2026/04/Untitled-design-15.png')}
        crumbs={[{ label: t('nav.about'), plain: true }, { label: t('about.certifications') }]}
      />

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            className="section-head--wide"
            kicker={c.kicker}
            title={c.heading}
            lead={c.hint}
          />
          <div className="certs">
            {CERTS.map((cert, i) => (
              <Reveal key={cert.code} effect="up" delay={i * 110} as="article" className="cert-card">
                <button type="button" className="cert-card__img" onClick={() => setZoom(cert)} aria-label={interpolate(c.view, cert)}>
                  <img src={cert.src} alt={interpolate(c.alt, cert)} loading="lazy" />
                  <span className="cert-card__zoom" aria-hidden="true">
                    <ZoomIn size={18} />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={c.ctaTitle} text={c.ctaText} primary={{ label: c.ctaButton, to: '/contact' }} />

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={interpolate(c.dialog, zoom)} onClick={() => setZoom(null)}>
          <button type="button" className="icon-btn lightbox__close" aria-label={t('globalPresence.close')} onClick={() => setZoom(null)}>
            <CloseIcon size={22} />
          </button>
          <img src={zoom.src} alt={interpolate(c.dialog, zoom)} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
