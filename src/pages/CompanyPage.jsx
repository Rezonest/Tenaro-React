import { useParams } from 'react-router-dom';
import { PageHero } from '../components/ui';
import Reveal from '../components/Reveal';
import { Atom, Droplet, Factory, HardHat, Landmark, Leaf, MailIcon, MapPin, Package, Refresh, ShieldCheck, Sun, Target, Wrench, Zap } from '../components/Icons';
import { COMPANY_PAGES } from '../data/companies';
import { useT } from '../i18n';
import NotFound from './NotFound';

// Page for one Tenaro company abroad (/our-global-presence/:slug); photos and contact details in src/data/companies.js,
// text in companies.<slug> of src/i18n/pages/<lang>.js.
// Layout: photo banner; two columns that start and end level:
//   left  = establishment and purpose (no heading), a photo that fills the spare height, Company Information
//   right = Business Activities, Key Industry Focus

const SECTOR_ICONS = {
  oem: Package,
  heavy: Factory,
  power: Zap,
  oilGas: Droplet,
  chemicals: Atom,
  wasteEnergy: Leaf,
  machinery: Wrench,
  civil: Landmark,
  construction: HardHat,
  renewable: Sun,
  water: Droplet,
  process: Atom,
  environment: ShieldCheck,
  automation: Target,
  maintenance: Refresh,
};

export default function CompanyPage() {
  const { slug } = useParams();
  const { t, page } = useT();
  const c = Object.hasOwn(COMPANY_PAGES, slug) ? COMPANY_PAGES[slug] : null;
  if (!c) return <NotFound />;
  const text = page('companies')[slug];

  return (
    <>
      <PageHero
        title={c.name}
        image={c.hero}
        imagePosition={c.heroPosition}
        crumbs={[{ label: t('nav.globalPresence'), to: '/our-global-presence' }, { label: c.name }]}
        above={<p className="co-hero__country">{text.country}</p>}
      />

      <section className="section section--soft">
        <div className="container co-grid">
          <div className="co-col co-col--left">
            <Reveal effect="up" className="co-card co-intro">
              {text.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>

            <figure className="co-photo">
              <img src={c.photo} alt={text.photoAlt} loading="lazy" decoding="async" />
            </figure>

            <Reveal as="aside" effect="up" className="co-info" aria-labelledby="co-info-title">
              <h2 id="co-info-title" className="co-info__title">
                {t('company.info')}
              </h2>
              <ul className="co-info__list">
                {c.contact.address.length > 0 && (
                  <li>
                    <span className="co-info__icon" aria-hidden="true">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <span className="co-info__label">{t('company.address')}</span>
                      <address className="co-info__value">
                        {c.contact.address.map((line, i) => (
                          <span key={line}>
                            {i > 0 && <br />}
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </li>
                )}
                <li>
                  <span className="co-info__icon" aria-hidden="true">
                    <MailIcon size={20} />
                  </span>
                  <div>
                    <span className="co-info__label">{t('company.email')}</span>
                    <a className="co-info__value" href={`mailto:${c.contact.email}`}>
                      {c.contact.email}
                    </a>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="co-col co-col--right">
            <Reveal effect="up" delay={80} className="co-card">
              <h2 className="co-card__title">{t('company.activities')}</h2>
              <ol className="co-activities">
                {text.activities.map((a, i) => (
                  <li key={a.title} className="co-activity">
                    <span className="co-activity__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3>{a.title}</h3>
                      <p>{a.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal effect="up" delay={80} className="co-card">
              <h2 className="co-card__title">{t('company.focus')}</h2>
              <ul className="co-sectors">
                {text.sectors.map((name, i) => {
                  const Icon = SECTOR_ICONS[c.sectorIcons[i]] ?? Factory;
                  return (
                    <li key={name} className="co-sector">
                      <span className="co-sector__icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      {name}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
