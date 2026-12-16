import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import { CtaBand, PageHero, SectionHead } from '../components/ui';
import { CloseIcon, ZoomIn } from '../components/Icons';
import { img } from '../data/site';

// Scanned certificates (the standard code is used for the image's alt text and the zoom button label).
const CERTS = [
  { src: img('2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-QMS-1.png'), code: 'ISO 9001:2015' },
  { src: img('2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-EMS-1.png'), code: 'ISO 14001:2015' },
  { src: img('2026/06/SCAN-TENARO-GLOBAL-EPC-PRIVATE-LIMITED-OHSMS-1.png'), code: 'ISO 45001:2018' },
];

export default function Certifications() {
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
        title="Our Industry Credentials"
        lead="Compliance & Quality — we adhere to the most stringent international standards for quality and safety."
        image={img('2026/04/Untitled-design-15.png')}
        crumbs={[{ label: 'About Us', plain: true }, { label: 'Certifications' }]}
      />

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            className="section-head--wide"
            kicker="Certified management systems"
            title="Quality, environment, health and safety"
            lead="Click a certificate to view it full size."
          />
          <div className="certs">
            {CERTS.map((c, i) => (
              <Reveal key={c.code} effect="up" delay={i * 110} as="article" className="cert-card">
                <button type="button" className="cert-card__img" onClick={() => setZoom(c)} aria-label={`View ${c.code} certificate full size`}>
                  <img src={c.src} alt={`${c.code} certificate – Tenaro Global EPC Private Limited`} loading="lazy" />
                  <span className="cert-card__zoom" aria-hidden="true">
                    <ZoomIn size={18} />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Looking for Custom Solutions?" text="Share your requirements and our team will get back to you with technical specifications." primary={{ label: 'Request Technical Specs', to: '/contact' }} />

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${zoom.code} certificate`} onClick={() => setZoom(null)}>
          <button type="button" className="icon-btn lightbox__close" aria-label="Close" onClick={() => setZoom(null)}>
            <CloseIcon size={22} />
          </button>
          <img src={zoom.src} alt={`${zoom.code} certificate`} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
