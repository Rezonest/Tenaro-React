import { Link } from 'react-router-dom';
import { COMPANY, CONTACT, FOOTER_ABOUT, NAV, SOCIAL, CERTIFICATIONS } from '../data/site';
import { Rich, useT } from '../i18n';
import { Clock, MailIcon, MapPin, PhoneIcon, SOCIAL_ICONS, ShieldCheck } from './Icons';

export default function Footer() {
  const { t } = useT();
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label={COMPANY.name}>
            <img src={COMPANY.logo} alt={COMPANY.name} width="900" height="270" loading="lazy" />
          </Link>
          <p>{t('company.blurb')}</p>
        </div>

        <div className="footer__col">
          <h2 className="footer__title">{t('footer.linksTitle')}</h2>
          <ul className="footer__links">
            {NAV.filter((l) => l.to).map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{t(l.labelKey)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h2 className="footer__title">{t('footer.aboutTitle')}</h2>
          <ul className="footer__links">
            {FOOTER_ABOUT.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{t(l.labelKey)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__col--contact">
          <h2 className="footer__title">{t('footer.contactTitle')}</h2>
          <ul className="footer__contact">
            <li>
              <MapPin size={18} />
              <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer">
                {/* Non-breaking hyphen so "C-346" never splits across two lines */}
                {t('footer.address', { address: CONTACT.address.replace(/-/g, '\u2011') })}
              </a>
            </li>
            <li>
              <PhoneIcon size={18} />
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <MailIcon size={18} />
              <span>
                <a href={`mailto:${CONTACT.email}`} className="footer__email">{CONTACT.email}</a>
                <br />
                <a href={`mailto:${CONTACT.internationalEmail}`} className="footer__email">{CONTACT.internationalEmail}</a>
              </span>
            </li>
            <li>
              <Clock size={18} />
              <span>
                <span className="footer__hours-line">{t('hours.weekdaysShort')}</span>
                <br />
                {t(CONTACT.hoursKeys[1])}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom row above the divider line: ISO badges on the left, social icons on the right */}
      <div className="container footer__social-row">
        <ul className="footer__certs" aria-label={t('common.certifications')}>
          {CERTIFICATIONS.map((c) => (
            <li key={c.code} title={t(c.nameKey)}>
              <ShieldCheck size={14} /> {c.code}
            </li>
          ))}
        </ul>
        <ul className="footer__social" aria-label={t('footer.followTitle')}>
          {SOCIAL.map((s) => {
            const Icon = SOCIAL_ICONS[s.name];
            return (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon size={16} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            <Rich k="footer.copyright" vars={{ name: COMPANY.name }} />
          </p>
          <p className="footer__legal">
            <Link to="/disclaimer">{t('footer.disclaimer')}</Link>
            <Link to="/privacy-policy">{t('footer.privacy')}</Link>
            <span>
              {t('footer.websiteBy')}{' '}
              <a href="http://www.rezonest.com" target="_blank" rel="noopener noreferrer">
                Rezonest.com
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
