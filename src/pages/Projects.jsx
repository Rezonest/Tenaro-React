import { useState } from 'react';
import { CaseCard } from '../components/CaseStudies';
import { CtaBand, PageHero } from '../components/ui';
import { CASE_STUDIES } from '../data/international';
import { REGIONS } from '../data/markets';
import { img } from '../data/site';
import { useT } from '../i18n';

// All project references, filterable by region. The route only exists while CASE_STUDIES has entries (see App.jsx).

const regionOf = (countryCode) =>
  REGIONS.find((r) => r.places.some((p) => p.code === countryCode?.toUpperCase()))?.id ?? 'other';

export default function Projects() {
  const { t } = useT();
  const [region, setRegion] = useState('all');

  const withRegion = CASE_STUDIES.map((c) => ({ ...c, region: regionOf(c.countryCode) }));
  // Only offer tabs for regions that actually have projects
  const tabs = [...REGIONS.map((r) => r.id), 'other']
    .map((id) => ({ id, count: withRegion.filter((c) => c.region === id).length }))
    .filter((tab) => tab.count > 0);
  const shown = region === 'all' ? withRegion : withRegion.filter((c) => c.region === region);
  const tabLabel = (id) => (id === 'other' ? t('projects.otherRegions') : t(`map.region.${id}`));

  return (
    <>
      <PageHero
        title={t('projects.title')}
        lead={t('projects.lead')}
        image={img('2026/04/Untitled-design-15.png')}
        crumbs={[{ label: t('projects.title') }]}
        compact
      />

      <section className="section">
        <div className="container">
          {tabs.length > 1 && (
            <div className="tabs" role="group" aria-label={t('projects.filterLabel')}>
              <button type="button" className={region === 'all' ? 'is-active' : ''} aria-pressed={region === 'all'} onClick={() => setRegion('all')}>
                {t('map.allRegions')} <span>{withRegion.length}</span>
              </button>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={region === tab.id ? 'is-active' : ''}
                  aria-pressed={region === tab.id}
                  onClick={() => setRegion(tab.id)}
                >
                  {tabLabel(tab.id)} <span>{tab.count}</span>
                </button>
              ))}
            </div>
          )}
          <p className="visually-hidden" role="status">
            {t('projects.count', { count: shown.length })}
          </p>
          <div className="cases">
            {shown.map((c, i) => (
              <CaseCard key={`${c.countryCode}-${c.clientType}-${i}`} item={c} delay={(i % 3) * 90} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
